import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
const API_URL = import.meta.env.VITE_API_URL;

const AdminDashboard = () => {
  const { logout } = useContext(AuthContext);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [showAddDoctorModal, setShowAddDoctorModal] = useState(false);
  const [editingDoctorId, setEditingDoctorId] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [doctorsList, setDoctorsList] = useState([]);

  const [newDoctor, setNewDoctor] = useState({
    name: '',
    specialty: 'Cardiologist',
    email: '',
    phone: '',
    experience: '',
    fee: '',
    bio: ''
  });

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const token = localStorage.getItem('token');

        const apptRes = await axios.get(`${API_URL}/api/appointments/admin/all`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAppointments(apptRes.data);

        const docRes = await axios.get(`${API_URL}/api/doctors`);
        setDoctorsList(docRes.data);

        setLoading(false);
      } catch (err) {
        console.error("Administrative fetch failed", err);
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  const handleStatusChange = async (id, newStatus, reason = '') => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.patch(`${API_URL}/api/appointments/admin/status/${id}`,
        { status: newStatus, cancellationReason: reason },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setAppointments(appointments.map(app => app._id === id ? res.data : app));

      if (newStatus === 'Cancelled') {
        alert("✅ Appointment Cancelled.\n\nThe patient will now see a 'Cancelled' alert on their dashboard.");
      }
    } catch (err) {
      alert("Failed to alter status.");
    }
  };

  const emptyDoctorForm = {
    name: '',
    specialty: 'Cardiologist',
    email: '',
    phone: '',
    experience: '',
    fee: '',
    bio: ''
  };

  const openAddDoctorModal = () => {
    setEditingDoctorId(null);
    setNewDoctor(emptyDoctorForm);
    setShowAddDoctorModal(true);
  };

  const openEditDoctorModal = (doctor) => {
    setEditingDoctorId(doctor._id);
    setNewDoctor({
      name: doctor.name || '',
      specialty: doctor.specialty || 'Cardiologist',
      email: doctor.email || '',
      phone: doctor.phone || '',
      experience: doctor.experience || '',
      fee: doctor.fee || '',
      bio: doctor.bio || ''
    });
    setShowAddDoctorModal(true);
  };

  const handleAddDoctorSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const doctorData = {
        name: newDoctor.name.startsWith('Dr.') ? newDoctor.name : `Dr. ${newDoctor.name}`,
        specialty: newDoctor.specialty,
        email: newDoctor.email,
        phone: newDoctor.phone,
        experience: newDoctor.experience,
        fee: newDoctor.fee,
        bio: newDoctor.bio
      };

      if (editingDoctorId) {
        const res = await axios.put(`${API_URL}/api/doctors/${editingDoctorId}`, doctorData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDoctorsList(doctorsList.map(doc => doc._id === editingDoctorId ? res.data : doc));
        alert("✅ Cardiologist details updated!");
      } else {
        const res = await axios.post(`${API_URL}/api/doctors/add`, { ...doctorData, status: 'Available' }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDoctorsList([...doctorsList, res.data]);
        alert("✅ Cardiologist permanently added to the database!");
      }

      setNewDoctor(emptyDoctorForm);
      setEditingDoctorId(null);
      setShowAddDoctorModal(false);
    } catch (error) {
      console.error(error);
      alert(editingDoctorId ? "Failed to update doctor details." : "Failed to save doctor to database.");
    }
  };

  const handleDeleteDoctor = async (id) => {
    if (!window.confirm("Are you sure you want to remove this doctor from CardioCare?")) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/api/doctors/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDoctorsList(doctorsList.filter(doc => doc._id !== id));
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to remove doctor.");
    }
  };

  const pendingAppointments = appointments.filter(a => a.status === 'Pending');
  const pendingCount = pendingAppointments.length;
  const completedAppointments = appointments.filter(a => a.status === 'Completed');
  const completedCount = completedAppointments.length;

  const parseFeeAmount = (feeValue) => {
    if (typeof feeValue === 'number') return Number.isFinite(feeValue) ? feeValue : 0;
    const match = String(feeValue || '').replace(/,/g, '').match(/\d+(\.\d+)?/);
    return match ? parseFloat(match[0]) : 0;
  };

  const feeByDoctor = new Map(
    doctorsList.map(doc => [doc.name?.trim().toLowerCase(), parseFeeAmount(doc.fee)])
  );

  const estimatedRevenue = completedAppointments.reduce((total, app) => {
    const docFee = feeByDoctor.get(app.doctorName?.trim().toLowerCase()) ?? 0;
    return total + docFee;
  }, 0);

  const currencySymbol =
    doctorsList.map(d => String(d.fee || '').match(/[₹$€£]/)?.[0]).find(Boolean) || '$';

  const uniquePatients = [];
  const patientMap = new Map();
  appointments.forEach(app => {
    if (app.patientId && !patientMap.has(app.patientId._id)) {
      patientMap.set(app.patientId._id, true);
      uniquePatients.push({
        id: app.patientId._id,
        name: app.patientId.name,
        email: app.patientId.email,
        lastVisitDate: app.date,
        lastDoctor: app.doctorName
      });
    }
  });

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#081b46] font-bold text-blue-300">
        Loading CardioCare Control Center...
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gradient-to-b from-[#081b46] via-[#0b2357] to-[#07183d] text-blue-100/85 font-sans overflow-hidden">

      {/* ================= MOBILE HEADER ================= */}
      <div className="md:hidden bg-[#061436] border-b border-blue-400/20 text-white px-4 py-3 flex items-center justify-between shadow-lg z-30">
        <Link to="/" className="text-xl font-extrabold tracking-tight flex items-center gap-2 text-white">
          <i className="bi bi-heart-pulse-fill text-2xl text-blue-400 beat"></i>
          CardioCare
        </Link>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-2xl text-blue-100 focus:outline-none">
          <i className={`bi ${isMobileMenuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
        </button>
      </div>

      {/* ================= SIDEBAR ================= */}
      <aside className={`
        fixed md:relative inset-0 z-40 w-64 bg-[#061436] border-r border-blue-400/20 text-white flex flex-col shadow-xl transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        md:translate-x-0
      `}>
        <div className="p-6 border-b border-blue-400/20">
          <Link to="/" className="flex items-center gap-3 text-white">
            <i className="bi bi-heart-pulse-fill text-3xl text-blue-400 beat"></i>
            <div>
              <h2 className="font-extrabold text-xl tracking-tight">CardioCare</h2>
              <p className="text-[10px] text-blue-300 uppercase tracking-[3px] font-bold">Admin Portal</p>
            </div>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <SidebarButton icon="bi-grid-1x2-fill" label="Dashboard" isActive={activeTab === 'dashboard'} onClick={() => { setActiveTab('dashboard'); setIsMobileMenuOpen(false); }} />
          <SidebarButton icon="bi-calendar-check-fill" label="Appointments" isActive={activeTab === 'appointments'} onClick={() => { setActiveTab('appointments'); setIsMobileMenuOpen(false); }} badge={pendingCount} />
          <SidebarButton icon="bi-heart-pulse-fill" label="Cardiologists" isActive={activeTab === 'doctors'} onClick={() => { setActiveTab('doctors'); setIsMobileMenuOpen(false); }} />
          <SidebarButton icon="bi-people-fill" label="Patients" isActive={activeTab === 'patients'} onClick={() => { setActiveTab('patients'); setIsMobileMenuOpen(false); }} />
        </div>

        <div className="p-4 border-t border-blue-400/20">
          <button onClick={logout} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-900/60 border border-blue-400/25 hover:bg-rose-500/80 hover:border-rose-400 text-white rounded-xl font-bold transition">
            <i className="bi bi-box-arrow-right"></i> Logout
          </button>
        </div>
      </aside>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 z-30 md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      {/* ================= MAIN CONTENT AREA ================= */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">

        {/* Top Header */}
        <header className="h-16 bg-[#081b46]/80 backdrop-blur-md border-b border-blue-400/20 flex justify-between items-center px-4 md:px-8 shrink-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold shadow-sm">A</div>
            <div className="hidden md:block">
              <h3 className="font-bold text-white text-sm">CardioCare Admin Panel</h3>
              <p className="text-[10px] text-blue-300/75 font-medium leading-none">Cardiology Control Center</p>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-4 text-blue-200 text-xl relative">
            <div className="relative">
              <button onClick={() => setIsNotifOpen(!isNotifOpen)} className="hover:text-white focus:outline-none transition-colors">
                <i className="bi bi-bell"></i>
                {pendingCount > 0 && <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full border-2 border-[#081b46] animate-pulse"></span>}
              </button>

              {isNotifOpen && (
                <div className="absolute right-0 mt-3 w-72 md:w-80 bg-[#0b2357] rounded-2xl shadow-2xl border border-blue-400/30 z-50 overflow-hidden">
                  <div className="bg-[#081b46] border-b border-blue-400/20 px-4 py-3 flex justify-between items-center">
                    <h4 className="text-sm font-bold text-white">Notifications</h4>
                    <span className="bg-rose-500/25 border border-rose-400/35 text-rose-200 text-[10px] font-black px-2 py-0.5 rounded-full">{pendingCount} New</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {pendingAppointments.length === 0 ? (
                      <div className="p-4 text-center text-sm text-blue-200/70">No new notifications.</div>
                    ) : (
                      pendingAppointments.map(app => (
                        <div key={app._id} className="p-4 border-b border-blue-400/15 hover:bg-white/5 transition cursor-pointer" onClick={() => { setActiveTab('appointments'); setIsNotifOpen(false); setIsMobileMenuOpen(false); }}>
                          <p className="text-sm font-bold text-white">{app.patientId?.name || 'Unknown Patient'}</p>
                          <p className="text-xs text-blue-200/75 mt-0.5">Requested consultation with {app.doctorName}</p>
                          <p className="text-[10px] text-blue-300 font-bold mt-2"><i className="bi bi-clock"></i> Pending Approval</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Content View */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8" onClick={() => isNotifOpen && setIsNotifOpen(false)}>

          {activeTab === 'dashboard' && (
            <div className="max-w-6xl mx-auto animate-fade-in">

              {doctorsList.filter(d => d.status === 'Unavailable').length > 0 && (
                <div className="bg-rose-500/15 border border-rose-400/40 p-4 md:p-5 rounded-2xl mb-6 md:mb-8 flex flex-col md:flex-row md:items-center justify-between shadow-sm">
                  <div>
                    <h3 className="text-rose-200 font-black text-base md:text-lg flex items-center gap-2">
                      <i className="bi bi-exclamation-triangle-fill text-rose-400"></i> Cardiologist Emergency Alert
                    </h3>
                    <p className="text-rose-100/85 text-xs md:text-sm font-medium mt-1">
                      The following specialists are on emergency leave:
                      <span className="font-black ml-1 text-white">
                        {doctorsList.filter(d => d.status === 'Unavailable').map(d => d.name).join(', ')}
                      </span>
                    </p>
                    <p className="text-rose-200/75 text-xs mt-1">Please locate their pending or accepted appointments and cancel or reschedule them.</p>
                  </div>
                </div>
              )}

              <div className="mb-6 md:mb-8">
                <h1 className="text-2xl md:text-3xl font-black text-white">Welcome Back, Admin</h1>
                <p className="text-blue-200/75 text-sm md:text-base mt-1">Here is what is happening across CardioCare today.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
                <MetricCard title="Patients Visited" value={completedCount} icon="bi-people" color="bg-blue-500" subtext="Successfully treated" />
                <MetricCard title="Est. Revenue" value={`${currencySymbol}${estimatedRevenue.toLocaleString()}`} icon="bi-cash-stack" color="bg-emerald-500" subtext="Sum of completed session fees" />
                <MetricCard title="Pending Appts" value={pendingCount} icon="bi-clock-history" color="bg-amber-500" subtext="Require approval" />
                <MetricCard title="Active Specialists" value={doctorsList.length} icon="bi-heart-pulse" color="bg-indigo-500" subtext="Registered in system" />
              </div>

              <div className="mb-6 md:mb-8">
                <h4 className="text-xs font-bold text-blue-300/75 uppercase tracking-wider mb-3">Quick Actions</h4>
                <div className="flex flex-wrap gap-3">
                  <button onClick={openAddDoctorModal} className="hover-lift bg-blue-600 hover:bg-blue-500 text-white px-4 md:px-5 py-2.5 rounded-xl font-bold shadow-md shadow-blue-600/30 transition flex items-center gap-2 text-sm md:text-base">
                    <i className="bi bi-plus-lg"></i> Add Cardiologist
                  </button>
                  <button onClick={() => setActiveTab('appointments')} className="bg-white/10 border border-blue-400/30 hover:bg-white/15 text-white px-4 md:px-5 py-2.5 rounded-xl font-bold transition text-sm md:text-base">
                    View All Appointments
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="glow-card rounded-2xl p-5 md:p-6">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h3 className="font-bold text-white">Recent Appointments</h3>
                      <p className="text-xs text-blue-300/75">Latest 5 requests</p>
                    </div>
                    <button onClick={() => setActiveTab('appointments')} className="text-blue-300 text-sm font-bold hover:text-white hover:underline">View all &rarr;</button>
                  </div>
                  <div className="space-y-3">
                    {appointments.slice(0, 5).map(app => (
                      <div key={app._id} className="flex justify-between items-center py-2 border-b border-blue-400/15 last:border-0">
                        <div>
                          <p className="font-bold text-sm text-white">{app.patientId?.name || 'Unknown'}</p>
                          <p className="text-xs text-blue-200/75">{app.service} with {app.doctorName}</p>
                        </div>
                        <StatusBadge status={app.status} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glow-card rounded-2xl p-5 md:p-6">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h3 className="font-bold text-white">Action Required</h3>
                      <p className="text-xs text-blue-300/75">Pending Approvals</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {pendingAppointments.slice(0, 3).map(app => (
                      <div key={app._id} className="flex justify-between items-center py-2 border-b border-blue-400/15 last:border-0">
                        <div>
                          <p className="font-bold text-sm text-white">{app.patientId?.name || 'Unknown'}</p>
                          <p className="text-xs text-amber-300 font-medium">Waiting for approval</p>
                        </div>
                        <button onClick={() => setActiveTab('appointments')} className="bg-amber-500/20 text-amber-200 px-3 py-1 rounded-lg text-xs font-bold border border-amber-400/30 hover:bg-amber-500/30 transition">Review</button>
                      </div>
                    ))}
                    {pendingAppointments.length === 0 && (
                      <p className="text-center text-blue-200/60 text-sm py-4">No pending approvals</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div className="max-w-6xl mx-auto animate-fade-in">
              <h2 className="text-xl md:text-2xl font-black text-white mb-4 md:mb-6">Appointment Management</h2>
              <div className="glow-card rounded-2xl overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="bg-[#081b46]/70 text-blue-300/75 uppercase text-[11px] font-bold tracking-wider border-b border-blue-400/20">
                      <th className="py-3 md:py-4 px-4 md:px-6">Patient</th>
                      <th className="py-3 md:py-4 px-4 md:px-6">Specialist &amp; Service</th>
                      <th className="py-3 md:py-4 px-4 md:px-6">Date &amp; Time</th>
                      <th className="py-3 md:py-4 px-4 md:px-6">Status</th>
                      <th className="py-3 md:py-4 px-4 md:px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-400/15 text-sm text-blue-100">
                    {appointments.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="py-12 text-center text-blue-200/60 italic">No appointments found</td>
                      </tr>
                    ) : (
                      appointments.map((app) => (
                        <tr key={app._id} className="hover:bg-white/5 transition">
                          <td className="py-3 md:py-4 px-4 md:px-6 font-bold text-white">{app.patientId?.name || "Unknown"}</td>
                          <td className="py-3 md:py-4 px-4 md:px-6">
                            <span className="font-semibold text-white">{app.doctorName}</span>
                            <span className="block text-xs text-blue-200/70">{app.service}</span>
                          </td>
                          <td className="py-3 md:py-4 px-4 md:px-6">
                            {app.date} <span className="block text-xs text-blue-300 font-bold">{app.time}</span>
                          </td>
                          <td className="py-3 md:py-4 px-4 md:px-6"><StatusBadge status={app.status} /></td>
                          <td className="py-3 md:py-4 px-4 md:px-6 text-right">
                            <div className="flex flex-wrap justify-end gap-2">
                              {app.status === 'Pending' && (
                                <button onClick={() => handleStatusChange(app._id, 'Accepted')} className="bg-blue-600 hover:bg-blue-500 text-white px-2 md:px-3 py-1.5 rounded-lg text-xs font-bold transition shadow-sm">Approve</button>
                              )}
                              {app.status === 'Accepted' && (
                                <button onClick={() => handleStatusChange(app._id, 'Completed')} className="bg-emerald-600 hover:bg-emerald-500 text-white px-2 md:px-3 py-1.5 rounded-lg text-xs font-bold transition shadow-sm">Mark Visited</button>
                              )}
                              {(app.status === 'Pending' || app.status === 'Accepted') && (
                                <button onClick={() => {
                                  const isDocUnavailable = doctorsList.find(d => d.name === app.doctorName)?.status === 'Unavailable';
                                  const reason = isDocUnavailable
                                    ? `Appointment cancelled: Unfortunately, ${app.doctorName} is unavailable today due to an unexpected medical emergency.`
                                    : `Appointment cancelled by CardioCare administration.`;
                                  handleStatusChange(app._id, 'Cancelled', reason);
                                }} className="bg-rose-500/20 border border-rose-400/35 text-rose-200 px-2 md:px-3 py-1.5 rounded-lg text-xs font-bold transition hover:bg-rose-500/35">
                                  Cancel
                                </button>
                              )}
                            </div>
                            {(app.status === 'Completed' || app.status === 'Cancelled') && (
                              <div className="mt-2 flex flex-col items-end">
                                <span className="text-xs font-bold text-blue-200/75 block">
                                  {app.status === 'Completed' ? (
                                    <span className="text-emerald-300"><i className="bi bi-check-circle-fill mr-1"></i> Prescribed &amp; Visited</span>
                                  ) : (
                                    <span className="text-rose-300"><i className="bi bi-x-circle-fill mr-1"></i> Cancelled</span>
                                  )}
                                </span>
                                {app.status === 'Cancelled' && app.patientReply && (
                                  <div className="mt-2 p-2 bg-[#081b46] border border-blue-400/25 rounded-md shadow-sm text-left w-full max-w-[170px]">
                                    <p className="text-[9px] font-bold text-blue-300/70 uppercase tracking-wider mb-1">Patient Response:</p>
                                    {app.patientReply === 'accept' && (
                                      <span className="text-emerald-300 font-bold text-xs flex items-center gap-1">
                                        <i className="bi bi-check-circle-fill"></i> Accepted
                                      </span>
                                    )}
                                    {app.patientReply === 'same_doctor' && (
                                      <span className="text-blue-300 font-bold text-xs flex items-center gap-1">
                                        <i className="bi bi-arrow-repeat"></i> Re-booking (Same)
                                      </span>
                                    )}
                                    {app.patientReply === 'another_doctor' && (
                                      <span className="text-amber-300 font-bold text-xs flex items-center gap-1">
                                        <i className="bi bi-person-lines-fill"></i> Re-booking (Diff)
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* --- TAB 3: DOCTORS --- */}
          {activeTab === 'doctors' && (
            <div className="max-w-6xl mx-auto animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h2 className="text-xl md:text-2xl font-black text-white">Cardiology Staff</h2>
                <button onClick={openAddDoctorModal} className="hover-lift bg-blue-600 hover:bg-blue-500 text-white px-4 md:px-5 py-2.5 rounded-xl font-bold shadow-md shadow-blue-600/30 transition flex items-center gap-2 text-sm md:text-base">
                  <i className="bi bi-plus-lg"></i> Add New Cardiologist
                </button>
              </div>

              {doctorsList.length === 0 ? (
                <div className="glow-card rounded-2xl p-8 md:p-12 text-center text-blue-200/70">
                  <i className="bi bi-person-badge text-4xl md:text-5xl mb-3 block text-blue-400/60"></i>
                  <h3 className="text-base md:text-lg font-bold text-white">No Cardiologists Found</h3>
                  <p className="text-sm">Click &quot;Add New Cardiologist&quot; to populate your database.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {doctorsList.map(doctor => (
                    <div key={doctor._id} className="relative glow-card rounded-2xl p-5 md:p-6 text-center group">
                      <div className="absolute top-3 right-3 flex items-center gap-2">
                        <button
                          onClick={() => openEditDoctorModal(doctor)}
                          className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 text-blue-200 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all duration-200"
                          title="Edit Doctor"
                        >
                          <i className="bi bi-pencil-square text-sm"></i>
                        </button>
                        <button
                          onClick={() => handleDeleteDoctor(doctor._id)}
                          className="w-8 h-8 rounded-lg bg-rose-500/15 border border-rose-400/30 text-rose-300 hover:bg-rose-600 hover:text-white flex items-center justify-center transition-all duration-200"
                          title="Remove Doctor"
                        >
                          <i className="bi bi-trash-fill text-sm"></i>
                        </button>
                      </div>
                      <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-500/20 border-2 border-blue-400/35 text-blue-300 rounded-full flex items-center justify-center text-3xl md:text-4xl mx-auto mb-4 shadow-sm">
                        <i className="bi bi-person-heart"></i>
                      </div>
                      <h3 className="font-black text-base md:text-lg text-white">{doctor.name}</h3>
                      <p className="text-xs md:text-sm font-bold text-blue-300 mb-4">{doctor.specialty}</p>
                      <div className="space-y-2 text-xs text-blue-100/80 mb-5 md:mb-6 bg-[#081b46]/70 border border-blue-400/20 p-3 rounded-xl text-left">
                        <p className="truncate"><i className="bi bi-envelope mr-2 text-blue-400"></i> {doctor.email}</p>
                        <p><i className="bi bi-telephone mr-2 text-blue-400"></i> {doctor.phone}</p>
                        <p><i className="bi bi-briefcase mr-2 text-blue-400"></i> Exp: {doctor.experience || 'N/A'} | Fee: {doctor.fee || 'N/A'}</p>
                      </div>
                      <span className={`inline-block px-3 md:px-4 py-1.5 rounded-lg text-xs font-bold border ${doctor.status === 'Available' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30' :
                        'bg-rose-500/20 text-rose-300 border-rose-400/35 animate-pulse'
                        }`}>
                        {doctor.status === 'Available' ? '● Taking Appointments' : '● Emergency Leave'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'patients' && (
            <div className="max-w-6xl mx-auto animate-fade-in">
              <h2 className="text-xl md:text-2xl font-black text-white mb-4 md:mb-6">Patient Registry</h2>
              <div className="glow-card rounded-2xl overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-[#081b46]/70 text-blue-300/75 uppercase text-[11px] font-bold tracking-wider border-b border-blue-400/20">
                      <th className="py-3 md:py-4 px-4 md:px-6">Patient ID</th>
                      <th className="py-3 md:py-4 px-4 md:px-6">Patient Name</th>
                      <th className="py-3 md:py-4 px-4 md:px-6">Contact Email</th>
                      <th className="py-3 md:py-4 px-4 md:px-6">Latest Appointment</th>
                      <th className="py-3 md:py-4 px-4 md:px-6 text-right">Attending Cardiologist</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-400/15 text-sm text-blue-100">
                    {uniquePatients.length === 0 ? (
                      <tr><td colSpan="5" className="py-12 text-center text-blue-200/60 italic">No patients have booked appointments yet.</td></tr>
                    ) : (
                      uniquePatients.map((patient, index) => (
                        <tr key={index} className="hover:bg-white/5 transition">
                          <td className="py-3 md:py-4 px-4 md:px-6 text-xs text-blue-300/70 font-mono">#{patient.id.slice(-6).toUpperCase()}</td>
                          <td className="py-3 md:py-4 px-4 md:px-6 font-bold text-white">{patient.name}</td>
                          <td className="py-3 md:py-4 px-4 md:px-6 text-blue-200/75 text-xs md:text-sm break-all">{patient.email}</td>
                          <td className="py-3 md:py-4 px-4 md:px-6 font-medium text-white text-xs md:text-sm">{patient.lastVisitDate}</td>
                          <td className="py-3 md:py-4 px-4 md:px-6 text-right font-semibold text-blue-300 text-xs md:text-sm">{patient.lastDoctor}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* ================= ADD DOCTOR MODAL ================= */}
      {showAddDoctorModal && (
        <div className="fixed inset-0 bg-[#040d24]/75 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#0b2357] border border-blue-400/30 rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="bg-[#081b46] border-b border-blue-400/20 px-5 md:px-6 py-4 flex justify-between items-center text-white sticky top-0">
              <h3 className="font-bold text-base md:text-lg">
                <i className={`bi ${editingDoctorId ? 'bi-pencil-square' : 'bi-person-plus-fill'} text-blue-400 mr-2`}></i>
                {editingDoctorId ? 'Edit Cardiologist Details' : 'Register New Cardiologist'}
              </h3>
              <button onClick={() => { setShowAddDoctorModal(false); setEditingDoctorId(null); }} className="text-blue-200 hover:text-white text-2xl leading-none">&times;</button>
            </div>

            <form onSubmit={handleAddDoctorSubmit} className="p-5 md:p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-blue-300 uppercase tracking-wider mb-1">Doctor Name</label>
                <input required type="text" placeholder="e.g. John Doe" className="w-full p-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/45 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" value={newDoctor.name} onChange={e => setNewDoctor({ ...newDoctor, name: e.target.value })} />
              </div>

              <div>
                <label className="block text-xs font-bold text-blue-300 uppercase tracking-wider mb-1">Specialty</label>
                <select className="w-full p-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" value={newDoctor.specialty} onChange={e => setNewDoctor({ ...newDoctor, specialty: e.target.value })}>
                  <option value="Cardiologist" className="bg-[#081b46] text-white">Cardiologist</option>
                  <option value="Interventional Cardiologist" className="bg-[#081b46] text-white">Interventional Cardiologist</option>
                  <option value="Cardiac Electrophysiologist" className="bg-[#081b46] text-white">Cardiac Electrophysiologist</option>
                  <option value="Heart Failure Specialist" className="bg-[#081b46] text-white">Heart Failure Specialist</option>
                  <option value="Preventive Cardiologist" className="bg-[#081b46] text-white">Preventive Cardiologist</option>
                  <option value="Cardiac Rehabilitation Specialist" className="bg-[#081b46] text-white">Cardiac Rehabilitation Specialist</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-blue-300 uppercase tracking-wider mb-1">Email</label>
                  <input required type="email" placeholder="doc@cardiocare.com" className="w-full p-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/45 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" value={newDoctor.email} onChange={e => setNewDoctor({ ...newDoctor, email: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-blue-300 uppercase tracking-wider mb-1">Phone</label>
                  <input required type="text" placeholder="(555) 000-0000" className="w-full p-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/45 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" value={newDoctor.phone} onChange={e => setNewDoctor({ ...newDoctor, phone: e.target.value })} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-blue-300 uppercase tracking-wider mb-1">Experience</label>
                  <input required type="text" placeholder="e.g. 10+ Years" className="w-full p-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/45 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" value={newDoctor.experience} onChange={e => setNewDoctor({ ...newDoctor, experience: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-blue-300 uppercase tracking-wider mb-1">Session Fee</label>
                  <input required type="text" placeholder="e.g. $150" className="w-full p-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/45 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" value={newDoctor.fee} onChange={e => setNewDoctor({ ...newDoctor, fee: e.target.value })} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-blue-300 uppercase tracking-wider mb-1">Professional Bio</label>
                <textarea required rows="3" placeholder="Brief cardiology background..." className="w-full p-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/45 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none text-sm" value={newDoctor.bio} onChange={e => setNewDoctor({ ...newDoctor, bio: e.target.value })}></textarea>
              </div>

              <div className="pt-2 flex gap-3">
                <button type="button" onClick={() => { setShowAddDoctorModal(false); setEditingDoctorId(null); }} className="flex-1 bg-white/10 border border-blue-400/25 text-blue-100 py-3 rounded-xl font-bold hover:bg-white/15 transition text-sm">Cancel</button>
                <button type="submit" className="hover-lift flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold shadow-md shadow-blue-600/30 hover:bg-blue-500 transition text-sm">
                  {editingDoctorId ? 'Update Cardiologist' : 'Save Cardiologist'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

const SidebarButton = ({ icon, label, isActive, onClick, badge }) => (
  <button
    onClick={onClick}
    className={`w-full flex justify-between items-center px-4 py-3 rounded-xl font-bold transition-all duration-200 text-sm md:text-base ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'text-blue-200/80 hover:bg-white/10 hover:text-white'
      }`}
  >
    <div className="flex items-center gap-3">
      <i className={`bi ${icon} text-base md:text-lg ${isActive ? 'text-white' : 'text-blue-300'}`}></i>
      <span>{label}</span>
    </div>
    {badge > 0 && <span className="bg-rose-500 text-white text-[10px] px-2 py-0.5 rounded-full">{badge}</span>}
  </button>
);

const MetricCard = ({ title, value, icon, color, subtext }) => (
  <div className="glow-card rounded-2xl p-4 md:p-6 flex flex-col relative overflow-hidden">
    <div className={`absolute top-0 right-0 w-12 h-12 md:w-16 md:h-16 ${color} opacity-15 rounded-bl-[100px] rounded-tr-2xl`}></div>
    <div className="flex justify-between items-start mb-2">
      <p className="text-blue-200/80 text-[10px] md:text-xs font-bold uppercase tracking-wider">{title}</p>
      <div className={`w-8 h-8 md:w-10 md:h-10 ${color} text-white rounded-xl flex items-center justify-center text-sm md:text-lg shadow-sm`}>
        <i className={`bi ${icon}`}></i>
      </div>
    </div>
    <h3 className="text-xl md:text-3xl font-black text-white mb-1">{value}</h3>
    <p className="text-[8px] md:text-[10px] text-blue-300/75 font-semibold">{subtext}</p>
  </div>
);

const StatusBadge = ({ status }) => {
  const colors = {
    Pending: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    Accepted: 'bg-blue-500/20 text-blue-200 border-blue-400/30',
    Completed: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    Cancelled: 'bg-rose-500/20 text-rose-300 border-rose-400/30'
  };

  const displayText = status === 'Completed' ? 'Visited' : status;

  return (
    <span className={`px-2 py-0.5 md:px-2.5 md:py-1 rounded-md text-[8px] md:text-[10px] font-black uppercase tracking-wider border ${colors[status] || 'bg-blue-500/20 text-blue-200 border-blue-400/30'}`}>
      {displayText}
    </span>
  );
};

export default AdminDashboard;
