import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { jsPDF } from 'jspdf';
import { AuthContext } from '../context/AuthContext';
const API_URL = import.meta.env.VITE_API_URL;

const PatientDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [acknowledgedCancellations, setAcknowledgedCancellations] = useState([]);
  const [expandedDescriptions, setExpandedDescriptions] = useState({});

  const toggleDescription = (key) => {
    setExpandedDescriptions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [availableDoctors, setAvailableDoctors] = useState([]);

  const [bookingData, setBookingData] = useState({
    doctorName: '',
    service: 'Heart Check-up & Prevention',
    date: '',
    time: ''
  });
  const [bookingLoading, setBookingLoading] = useState(false);

  const handleDownloadPdf = (record) => {
    const doc = new jsPDF();
    const prescriptionText =
      record.prescription || 'No detailed notes provided by the doctor for this session.';

    doc.setFontSize(20);
    doc.setTextColor(30, 64, 175);
    doc.text('CardioCare - Official Medical Report', 20, 24);

    doc.setDrawColor(203, 213, 225);
    doc.line(20, 30, 190, 30);

    doc.setFontSize(11);
    doc.setTextColor(51, 65, 85);
    doc.text(`Patient: ${user?.name || 'Patient'}`, 20, 42);
    doc.text(`Email: ${user?.email || ''}`, 20, 49);
    doc.text(`Service: ${record.service || ''}`, 20, 59);
    doc.text(`Doctor: ${record.doctorName || ''}`, 20, 66);
    doc.text(`Visit Date: ${record.date || ''}`, 20, 73);
    doc.text(`Visit Time: ${record.time || ''}`, 20, 80);
    doc.text(`Status: ${record.status || 'Completed'}`, 20, 87);

    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text('Prescription & Treatment Notes', 20, 102);

    doc.setFontSize(11);
    doc.setTextColor(51, 65, 85);
    const wrappedNotes = doc.splitTextToSize(prescriptionText, 170);
    doc.text(wrappedNotes, 20, 112);

    const safeDate = String(record.date || 'report').replace(/[^a-zA-Z0-9-_]/g, '-');
    doc.save(`medical-report-${safeDate}.pdf`);
  };

  const handlePrintReport = (record) => {
    const escapeHtml = (value) =>
      String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const printWindow = window.open('', '_blank', 'width=800,height=900');
    if (!printWindow) {
      window.print();
      return;
    }

    const prescriptionText =
      record.prescription || 'No detailed notes provided by the doctor for this session.';

    printWindow.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>Medical Report - ${escapeHtml(record.date)}</title>
          <style>
            body { font-family: Arial, sans-serif; color: #1e293b; padding: 32px; line-height: 1.5; }
            h1 { color: #1d4ed8; margin-bottom: 4px; }
            .meta { color: #64748b; font-size: 13px; margin-bottom: 24px; border-bottom: 1px solid #cbd5e1; padding-bottom: 16px; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 24px; }
            .box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; }
            .label { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: bold; }
            .val { font-size: 14px; font-weight: bold; margin-top: 4px; }
            .notes { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; white-space: pre-wrap; }
          </style>
        </head>
        <body>
          <h1>CardioCare — Official Medical Report</h1>
          <div class="meta">Patient: ${escapeHtml(user?.name)} (${escapeHtml(user?.email)})</div>
          <div class="grid">
            <div class="box"><div class="label">Service</div><div class="val">${escapeHtml(record.service)}</div></div>
            <div class="box"><div class="label">Doctor</div><div class="val">${escapeHtml(record.doctorName)}</div></div>
            <div class="box"><div class="label">Visit Date</div><div class="val">${escapeHtml(record.date)}</div></div>
            <div class="box"><div class="label">Visit Time</div><div class="val">${escapeHtml(record.time)}</div></div>
          </div>
          <h3>Prescription &amp; Treatment Notes</h3>
          <div class="notes">${escapeHtml(prescriptionText)}</div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token') || localStorage.getItem('clinic_token');

      const apptResponse = await axios.get(`${API_URL}/api/appointments/mine`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(apptResponse.data.reverse());

      const docsResponse = await axios.get(`${API_URL}/api/doctors`);
      const liveDoctors = docsResponse.data;
      setAvailableDoctors(liveDoctors);

      if (liveDoctors.length > 0 && !bookingData.doctorName) {
        setBookingData(prev => ({
          ...prev,
          doctorName: liveDoctors[0].name,
          time: liveDoctors[0].timeSlots?.[0] || '09:00 AM'
        }));
      }
      setIsLoading(false);
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  useEffect(() => { if (user) fetchData(); }, [user]);

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setBookingLoading(true);
    try {
      const token = localStorage.getItem('token') || localStorage.getItem('clinic_token');
      await axios.post(`${API_URL}/api/appointments/book`, bookingData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("✅ Appointment successfully booked!");
      setBookingLoading(false);
      setActiveTab('dashboard');
      fetchData();
    } catch (err) {
      alert("Failed to book appointment.");
      setBookingLoading(false);
    }
  };

  const handleCancellationResponse = async (apt, decision) => {
    try {
      const token = localStorage.getItem('token') || localStorage.getItem('clinic_token');

      await axios.patch(`${API_URL}/api/appointments/${apt._id}/reply`,
        { reply: decision },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (decision === 'another_doctor') {
        setBookingData(prev => ({ ...prev, service: apt.service }));
        setActiveTab('book');
        setIsSidebarOpen(false);
      } else if (decision === 'same_doctor') {
        setBookingData(prev => ({ ...prev, doctorName: apt.doctorName, service: apt.service }));
        setActiveTab('book');
        setIsSidebarOpen(false);
      }

      setAcknowledgedCancellations([...acknowledgedCancellations, apt._id]);
    } catch (err) {
      console.error(err);
      alert("Failed to send your response to the clinic. Please try again.");
    }
  };

  const selectedDoctorObj = availableDoctors.find(doc => doc.name === bookingData.doctorName);
  const dynamicTimeSlots = selectedDoctorObj?.timeSlots || ['09:00 AM', '10:30 AM', '01:00 PM'];

  const upcomingAppointments = appointments.filter(a => a.status === 'Pending' || a.status === 'Accepted').length;
  const completedAppointmentsList = appointments.filter(a => a.status === 'Completed');
  const completedAppointments = completedAppointmentsList.length;

  if (!user) return null;
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#081b46] font-bold text-blue-300">
        Loading your CardioCare health portal...
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gradient-to-b from-[#081b46] via-[#0b2357] to-[#07183d] text-blue-100/85 font-sans overflow-hidden">

      {/* ================= SIDEBAR ================= */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#061436] border-r border-blue-400/20 text-white shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
        <div className="h-20 flex items-center justify-between px-6 border-b border-blue-400/20">
          <div>
            <Link to="/" className="text-xl font-black text-white flex items-center gap-2">
              <i className="bi bi-heart-pulse-fill text-2xl text-blue-400 beat"></i> CardioCare
            </Link>
            <p className="text-[8px] md:text-[10px] text-blue-300 uppercase tracking-widest font-bold mt-1">Heart Health Portal</p>
          </div>
          <button className="md:hidden text-blue-200 text-2xl" onClick={() => setIsSidebarOpen(false)}><i className="bi bi-x"></i></button>
        </div>

        <div className="flex-1 py-6 px-4 space-y-2">
          <SidebarButton icon="bi-grid-1x2-fill" label="My Appointments" isActive={activeTab === 'dashboard'} onClick={() => { setActiveTab('dashboard'); setIsSidebarOpen(false); }} />
          <SidebarButton icon="bi-calendar-plus-fill" label="Book a Visit" isActive={activeTab === 'book'} onClick={() => { setActiveTab('book'); setIsSidebarOpen(false); }} />
          <SidebarButton icon="bi-file-earmark-medical-fill" label="Medical Records" isActive={activeTab === 'records'} onClick={() => { setActiveTab('records'); setIsSidebarOpen(false); }} />
          <SidebarButton icon="bi-person-badge-fill" label="My Profile" isActive={activeTab === 'profile'} onClick={() => { setActiveTab('profile'); setIsSidebarOpen(false); }} />
        </div>

        <div className="p-4 border-t border-blue-400/20">
          <button onClick={() => { logout(); navigate('/login'); }} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-900/60 border border-blue-400/25 hover:bg-rose-500/80 hover:border-rose-400 text-white rounded-xl font-bold transition-colors">
            <i className="bi bi-box-arrow-right"></i> Logout
          </button>
        </div>
      </aside>

      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={() => setIsSidebarOpen(false)}></div>
      )}

      {/* ================= CONTENT AREA ================= */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">

        <header className="h-16 md:h-20 bg-[#081b46]/80 backdrop-blur-md border-b border-blue-400/20 px-4 md:px-8 flex items-center justify-between shadow-sm z-10">
          <div className="flex items-center gap-3">
            <button className="md:hidden text-blue-200 text-2xl" onClick={() => setIsSidebarOpen(true)}>
              <i className="bi bi-list"></i>
            </button>
            <div className="hidden md:block">
              <h3 className="font-bold text-white">CardioCare Patient Portal</h3>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <div className="text-right hidden xs:block">
              <p className="text-xs md:text-sm font-black text-white truncate max-w-[120px] md:max-w-none">{user.name}</p>
              <p className="text-[8px] md:text-[10px] bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-bold px-2 py-0.5 rounded uppercase inline-block">Active Patient</p>
            </div>
            <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-base md:text-lg shadow-lg cursor-pointer hover:bg-blue-500 transition" onClick={() => { setActiveTab('profile'); setIsSidebarOpen(false); }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-5xl mx-auto">

            {/* --- TAB 1: DASHBOARD --- */}
            {activeTab === 'dashboard' && (
              <div className="animate-fade-in">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 md:mb-8 gap-4">
                  <div>
                    <h1 className="text-xl md:text-3xl font-black text-white">Welcome back, {user.name.split(' ')[0]}!</h1>
                    <p className="text-xs md:text-sm text-blue-200/75 mt-1">Here is an overview of your cardiology care schedule.</p>
                  </div>
                  <button onClick={() => { setActiveTab('book'); setIsSidebarOpen(false); }} className="hover-lift bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-md hover:bg-blue-500 transition text-sm w-full sm:w-auto">
                    + Book New Visit
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 mb-6 md:mb-8">
                  <div className="glow-card p-4 md:p-6 rounded-2xl">
                    <p className="text-[10px] md:text-xs font-bold text-blue-300/80 uppercase">Upcoming Visits</p>
                    <h3 className="text-2xl md:text-3xl font-black text-blue-300 mt-1">{upcomingAppointments}</h3>
                  </div>
                  <div className="glow-card p-4 md:p-6 rounded-2xl">
                    <p className="text-[10px] md:text-xs font-bold text-blue-300/80 uppercase">Completed Visits</p>
                    <h3 className="text-2xl md:text-3xl font-black text-white mt-1">{completedAppointments}</h3>
                  </div>
                  <div className="hidden md:flex bg-gradient-to-br from-blue-600 to-indigo-600 p-6 rounded-2xl shadow-lg text-white flex-col justify-center items-start cursor-pointer hover-lift transition" onClick={() => { setActiveTab('book'); setIsSidebarOpen(false); }}>
                    <i className="bi bi-calendar-plus text-3xl mb-2"></i>
                    <p className="font-bold">Need a cardiologist?</p>
                    <p className="text-xs text-blue-100">Schedule now &rarr;</p>
                  </div>
                </div>

                <h3 className="text-lg md:text-xl font-black text-white mb-3 md:mb-4">Your Appointment History</h3>

                {appointments.length === 0 ? (
                  <div className="glow-card p-8 md:p-12 rounded-2xl border border-dashed border-blue-400/30 text-center">
                    <i className="bi bi-calendar-x text-3xl md:text-4xl text-blue-300/50 mb-3 block"></i>
                    <p className="text-blue-100/80 font-medium text-sm md:text-base">You have no appointments yet.</p>
                    <button onClick={() => { setActiveTab('book'); setIsSidebarOpen(false); }} className="mt-4 text-blue-300 font-bold hover:text-white hover:underline text-sm md:text-base">Book your first cardiology visit</button>
                  </div>
                ) : (
                  <div className="space-y-3 md:space-y-4">
                    {appointments.map((apt) => (
                      <div key={apt._id} className="glow-card p-4 md:p-6 rounded-2xl">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                          <div>
                            <h4 className="font-black text-base md:text-lg text-white">{apt.service}</h4>
                            <p className="text-xs md:text-sm font-bold text-blue-200/80 mt-0.5">
                              Consultation with: <span className="text-blue-300">{apt.doctorName || "Not assigned"}</span>
                            </p>
                            <p className="text-[10px] md:text-xs text-blue-300/70 mt-1"><i className="bi bi-calendar-event mr-1"></i> {apt.date} at {apt.time}</p>
                          </div>

                          <div className="text-left sm:text-right">
                            <span className={`px-2 md:px-3 py-1 text-[9px] md:text-[10px] font-black uppercase rounded-lg ${
                              apt.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' :
                              apt.status === 'Cancelled' ? 'bg-rose-500/20 text-rose-300 border border-rose-400/30' :
                              'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                            }`}>
                              {apt.status}
                            </span>
                          </div>
                        </div>

                        {apt.status === 'Completed' && apt.prescription && (
                          <div className="mt-4 md:mt-5">
                            <button
                              type="button"
                              onClick={() => toggleDescription(`appt-${apt._id}`)}
                              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-500/20 border border-blue-400/35 text-blue-200 hover:bg-blue-600 hover:text-white text-xs font-bold transition-colors"
                            >
                              <i className={`bi ${expandedDescriptions[`appt-${apt._id}`] ? 'bi-eye-slash' : 'bi-file-medical'}`}></i>
                              {expandedDescriptions[`appt-${apt._id}`] ? 'Hide Medical Description' : 'Show Medical Description'}
                            </button>
                            {expandedDescriptions[`appt-${apt._id}`] && (
                              <div className="mt-3 bg-[#081b46]/70 p-3 md:p-4 rounded-xl border border-blue-400/20 animate-fade-in">
                                <p className="text-[10px] md:text-xs font-bold text-blue-300 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                                  <i className="bi bi-capsule"></i> Cardiologist&apos;s Prescription
                                </p>
                                <p className="text-xs md:text-sm font-medium text-blue-100/90 whitespace-pre-wrap leading-relaxed">{apt.prescription}</p>
                              </div>
                            )}
                          </div>
                        )}

                        {apt.status === 'Cancelled' && (
                          <div className="mt-4 md:mt-5 bg-rose-500/15 p-3 md:p-4 rounded-xl border border-rose-400/30 flex flex-col gap-3">
                            <div className="flex gap-3 md:gap-4 items-start w-full">
                              <div className="text-rose-400 text-xl md:text-2xl mt-1"><i className="bi bi-info-circle-fill"></i></div>
                              <div className="flex-1">
                                <p className="text-[10px] md:text-xs font-bold text-rose-300 uppercase tracking-widest mb-1">Cancellation Notice</p>
                                <p className="text-xs md:text-sm font-medium text-rose-100/90 leading-relaxed">
                                  {apt.cancellationReason || "Your appointment was cancelled by the clinic administration. Please contact the front desk for rescheduling."}
                                </p>
                              </div>
                            </div>

                            {!acknowledgedCancellations.includes(apt._id) && !apt.patientReply && (
                              <div className="mt-2 pl-8 md:pl-10 w-full flex flex-col sm:flex-row gap-2">
                                <button
                                  onClick={() => handleCancellationResponse(apt, 'another_doctor')}
                                  className="bg-white/10 border border-rose-400/40 text-rose-200 hover:bg-rose-600 hover:text-white px-2 md:px-3 py-2 rounded-lg text-[10px] md:text-xs font-bold transition shadow-sm flex-1 text-center"
                                >
                                  <i className="bi bi-person-lines-fill mr-1"></i> See Another Doctor
                                </button>
                                <button
                                  onClick={() => handleCancellationResponse(apt, 'same_doctor')}
                                  className="bg-white/10 border border-blue-400/40 text-blue-200 hover:bg-blue-600 hover:text-white px-2 md:px-3 py-2 rounded-lg text-[10px] md:text-xs font-bold transition shadow-sm flex-1 text-center"
                                >
                                  <i className="bi bi-calendar-event mr-1"></i> Reschedule Visit
                                </button>
                                <button
                                  onClick={() => handleCancellationResponse(apt, 'accept')}
                                  className="bg-[#081b46] hover:bg-blue-900 text-white px-2 md:px-3 py-2 rounded-lg text-[10px] md:text-xs font-bold transition shadow-sm flex-1 text-center"
                                >
                                  <i className="bi bi-check2 mr-1"></i> Okay, I Accept
                                </button>
                              </div>
                            )}

                            {(acknowledgedCancellations.includes(apt._id) || apt.patientReply) && (
                              <div className="mt-2 pl-8 md:pl-10 text-[10px] md:text-xs font-bold text-blue-200/75 flex items-center gap-1">
                                <i className="bi bi-check-circle-fill text-emerald-400"></i> Cancellation Acknowledged
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* --- TAB 2: BOOK APPOINTMENT --- */}
            {activeTab === 'book' && (
              <div className="animate-fade-in max-w-3xl mx-auto">
                <div className="mb-6 md:mb-8 text-center">
                  <h2 className="text-2xl md:text-3xl font-black text-white">Schedule a Cardiology Visit</h2>
                  <p className="text-sm md:text-base text-blue-200/75 mt-2">Select a heart specialist and find a time that works for you.</p>
                </div>

                <div className="glow-card p-5 md:p-8 rounded-2xl md:rounded-3xl">
                  <form onSubmit={handleBookAppointment} className="space-y-5 md:space-y-6">

                    <div>
                      <label className="block text-[10px] md:text-xs font-bold text-blue-300 uppercase tracking-wider mb-2">Select Specialist</label>
                      <select required className="w-full p-3 md:p-4 bg-[#081b46]/80 border border-blue-400/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition font-medium text-white text-sm md:text-base" value={bookingData.doctorName} onChange={(e) => setBookingData({ ...bookingData, doctorName: e.target.value })}>
                        {availableDoctors.length === 0 && <option className="bg-[#081b46] text-white">Loading doctors...</option>}
                        {availableDoctors.map(doc => <option key={doc._id} value={doc.name} className="bg-[#081b46] text-white">{doc.name} - {doc.specialty}</option>)}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label className="block text-[10px] md:text-xs font-bold text-blue-300 uppercase tracking-wider mb-2">Preferred Date</label>
                        <input required type="date" className="w-full p-3 md:p-4 bg-[#081b46]/80 border border-blue-400/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition font-medium text-white text-sm md:text-base" onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })} />
                      </div>
                      <div>
                        <label className="block text-[10px] md:text-xs font-bold text-blue-300 uppercase tracking-wider mb-2">Available Time</label>
                        <select required className="w-full p-3 md:p-4 bg-[#081b46]/80 border border-blue-400/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition font-medium text-white text-sm md:text-base" value={bookingData.time} onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}>
                          {dynamicTimeSlots.map(slot => <option key={slot} value={slot} className="bg-[#081b46] text-white">{slot}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] md:text-xs font-bold text-blue-300 uppercase tracking-wider mb-2">Cardiac Service / Reason</label>
                      <input type="text" placeholder="e.g. Heart Check-up, ECG Review, Arrhythmia Consultation" className="w-full p-3 md:p-4 bg-[#081b46]/80 border border-blue-400/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition font-medium text-white placeholder:text-blue-200/45 text-sm md:text-base" value={bookingData.service} onChange={(e) => setBookingData({ ...bookingData, service: e.target.value })} />
                    </div>

                    <div className="pt-2 md:pt-4">
                      <button disabled={bookingLoading} className="hover-lift w-full bg-blue-600 text-white font-black py-3 md:py-4 rounded-xl shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition-all disabled:bg-blue-400/50 text-sm md:text-base">
                        {bookingLoading ? 'Securing Appointment...' : 'Confirm Appointment'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* --- TAB 3: MEDICAL RECORDS --- */}
            {activeTab === 'records' && (
              <div className="animate-fade-in">
                <div className="mb-6 md:mb-8">
                  <h2 className="text-2xl md:text-3xl font-black text-white">My Cardiac Records</h2>
                  <p className="text-sm md:text-base text-blue-200/75 mt-2">Access your past visit summaries, prescriptions, and official CardioCare reports.</p>
                </div>

                {completedAppointmentsList.length === 0 ? (
                  <div className="glow-card p-8 md:p-12 rounded-2xl border border-dashed border-blue-400/30 text-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-500/20 text-blue-300 rounded-full flex items-center justify-center text-3xl md:text-4xl mx-auto mb-4">
                      <i className="bi bi-folder-x"></i>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-white mb-2">No records found</h3>
                    <p className="text-xs md:text-sm text-blue-200/75">You do not have any completed medical reports yet. Records will appear here after your cardiologist completes your visit.</p>
                  </div>
                ) : (
                  <div className="space-y-4 md:space-y-6">
                    {completedAppointmentsList.map((record) => (
                      <div key={record._id} className="glow-card rounded-2xl md:rounded-3xl overflow-hidden">
                        <div className="p-4 md:p-6 border-b border-blue-400/20 bg-[#081b46]/70">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 rounded-xl flex items-center justify-center text-lg md:text-xl shadow-sm">
                                <i className="bi bi-file-earmark-medical-fill"></i>
                              </div>
                              <div>
                                <h4 className="font-black text-base md:text-xl text-white">{record.service}</h4>
                                <p className="text-xs md:text-sm font-bold text-blue-200/80">{record.doctorName}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 px-2 md:px-3 py-1 rounded-lg text-[10px] md:text-xs font-bold uppercase">
                                Completed
                              </span>
                              <span className="text-[10px] md:text-xs text-blue-300/75">{record.date}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col lg:flex-row">
                          <div className="flex-1 p-4 md:p-6 lg:border-r border-blue-400/20">
                            <div className="mb-4">
                              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <p className="text-[10px] md:text-xs font-bold text-blue-300/80 uppercase tracking-wider flex items-center gap-2">
                                  <i className="bi bi-capsule text-blue-400"></i> Prescription &amp; Treatment Notes
                                </p>
                                <button
                                  type="button"
                                  onClick={() => toggleDescription(`rec-${record._id}`)}
                                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-500/20 border border-blue-400/35 text-blue-200 hover:bg-blue-600 hover:text-white text-xs font-bold transition-colors"
                                >
                                  <i className={`bi ${expandedDescriptions[`rec-${record._id}`] ? 'bi-eye-slash' : 'bi-file-medical'}`}></i>
                                  {expandedDescriptions[`rec-${record._id}`] ? 'Hide Medical Description' : 'Show Medical Description'}
                                </button>
                              </div>
                              {expandedDescriptions[`rec-${record._id}`] && (
                                <div className="bg-[#081b46]/70 rounded-xl p-3 md:p-4 border border-blue-400/20 animate-fade-in">
                                  <p className="text-xs md:text-sm font-medium text-blue-100/90 leading-relaxed whitespace-pre-wrap">
                                    {record.prescription || "No detailed notes provided by the doctor for this session."}
                                  </p>
                                </div>
                              )}
                            </div>

                            <div className="grid grid-cols-2 gap-3 md:gap-4">
                              <div className="bg-[#081b46]/60 border border-blue-400/20 rounded-lg p-2 md:p-3">
                                <p className="text-[9px] md:text-[10px] font-bold text-blue-300/75 uppercase">Visit Date</p>
                                <p className="text-xs md:text-sm font-bold text-white">{record.date}</p>
                              </div>
                              <div className="bg-[#081b46]/60 border border-blue-400/20 rounded-lg p-2 md:p-3">
                                <p className="text-[9px] md:text-[10px] font-bold text-blue-300/75 uppercase">Time</p>
                                <p className="text-xs md:text-sm font-bold text-white">{record.time}</p>
                              </div>
                            </div>
                          </div>

                          <div className="bg-[#081b46]/50 p-5 md:p-6 lg:w-72 flex flex-col justify-center items-center text-center">
                            <div className="w-14 h-14 md:w-16 md:h-16 bg-rose-500/20 border border-rose-400/30 rounded-full shadow-sm flex items-center justify-center text-rose-300 text-2xl md:text-3xl mb-3 md:mb-4">
                              <i className="bi bi-file-pdf-fill"></i>
                            </div>
                            <h5 className="font-bold text-white mb-1 text-sm md:text-base">Official Medical Report</h5>
                            <p className="text-[10px] md:text-xs text-blue-200/75 mb-4 md:mb-6">Generated on {record.date}</p>

                            <div className="w-full space-y-2">
                              <button
                                onClick={() => handleDownloadPdf(record)}
                                className="w-full bg-white/10 border border-blue-400/40 text-blue-100 font-bold py-2 md:py-2.5 rounded-xl hover:bg-blue-600 hover:text-white transition shadow-sm text-xs md:text-sm"
                              >
                                <i className="bi bi-download mr-2"></i> Download PDF
                              </button>
                              <button
                                onClick={() => handlePrintReport(record)}
                                className="hover-lift w-full bg-blue-600 text-white font-bold py-2 md:py-2.5 rounded-xl hover:bg-blue-500 transition shadow-sm text-xs md:text-sm"
                              >
                                <i className="bi bi-printer mr-2"></i> Print Report
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* --- TAB 4: MY PROFILE --- */}
            {activeTab === 'profile' && (
              <div className="animate-fade-in max-w-2xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-white mb-6 md:mb-8">My Profile</h2>

                <div className="glow-card rounded-2xl md:rounded-3xl p-6 md:p-8 mb-6 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-full flex items-center justify-center text-5xl md:text-6xl font-black shadow-lg shadow-blue-500/30 shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-center md:text-left flex-1">
                    <h3 className="text-2xl md:text-3xl font-black text-white mb-1">{user.name}</h3>
                    <p className="text-blue-200/80 font-medium mb-4 flex items-center justify-center md:justify-start gap-2 text-sm md:text-base">
                      <i className="bi bi-envelope text-blue-400"></i> {user.email}
                    </p>
                    <span className="bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 px-3 md:px-4 py-1.5 rounded-lg text-[10px] md:text-xs font-black uppercase tracking-widest inline-block mb-6">
                      <i className="bi bi-shield-check mr-1"></i> Verified Patient
                    </span>

                    <div className="grid grid-cols-2 gap-4 border-t border-blue-400/20 pt-5 md:pt-6 mt-2">
                      <div>
                        <p className="text-[9px] md:text-[10px] font-bold text-blue-300/70 uppercase tracking-wider">Account Role</p>
                        <p className="font-bold text-white capitalize text-sm md:text-base">{user.role}</p>
                      </div>
                      <div>
                        <p className="text-[9px] md:text-[10px] font-bold text-blue-300/70 uppercase tracking-wider">Patient ID</p>
                        <p className="font-mono font-bold text-blue-200 text-xs md:text-sm">#{user.id ? user.id.slice(-6).toUpperCase() : 'N/A'}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-500/15 rounded-xl md:rounded-2xl p-5 md:p-6 border border-blue-400/30 flex items-start gap-3 md:gap-4">
                  <div className="text-2xl md:text-3xl text-blue-300"><i className="bi bi-info-circle-fill"></i></div>
                  <div>
                    <h4 className="font-bold text-white mb-1 text-sm md:text-base">Need to update your details?</h4>
                    <p className="text-xs md:text-sm text-blue-100/85 leading-relaxed">To change your primary email or contact information, please speak to the front desk administrator during your next visit to CardioCare to ensure your medical records remain secure.</p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
};

const SidebarButton = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-200 text-sm md:text-base ${
      isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'text-blue-200/80 hover:bg-white/10 hover:text-white'
    }`}
  >
    <i className={`bi ${icon} text-base md:text-lg`}></i>
    <span>{label}</span>
  </button>
);

export default PatientDashboard;
