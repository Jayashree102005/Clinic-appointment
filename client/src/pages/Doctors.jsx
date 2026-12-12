import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Footer from '../component/Footer';
import Reveal from '../component/Reveal';
import doctorsHero from '../assets/images/doctors-hero.jpg';
const API_URL = import.meta.env.VITE_API_URL;

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/doctors`);
        setDoctors(res.data);
      } catch (err) {
        console.error("Failed to fetch doctors:", err);
      }
    };
    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = specialtyFilter === "All" || doc.specialty === specialtyFilter;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="bg-gradient-to-b from-[#081b46] via-[#0b2357] to-[#07183d] text-blue-100/85 min-h-screen flex flex-col relative overflow-x-hidden">

      {/* ================= 1. HERO BANNER ================= */}
      <section className="relative bg-[#081b46] text-white overflow-hidden border-b border-blue-400/20 min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-top"
          style={{ backgroundImage: `url(${doctorsHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081b46]/80 via-[#081b46]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#081b46]/70 via-transparent to-transparent" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 font-bold uppercase tracking-wider text-xs mb-4">
              <i className="bi bi-shield-check"></i> Verified Medical Staff
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
              Find and Book Your <span className="text-blue-400">Specialist</span>
            </h1>
            <p className="text-lg text-blue-100/85 max-w-xl leading-relaxed">
              Connect with vetted professionals. Filter through fields, read genuine patient testimonials, and secure your time slot instantly.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 2. FLOATING SEARCH & FILTER BAR ================= */}
      <section className="max-w-6xl mx-auto px-4 w-full mt-10 relative z-20">
        <div className="glow-card rounded-2xl p-4 md:p-6 flex flex-col md:flex-row gap-4 backdrop-blur-md">
          <div className="flex-1 relative">
            <i className="bi bi-search absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300/70"></i>
            <input
              type="text"
              placeholder="Search by doctor name..."
              className="w-full pl-12 pr-4 py-3.5 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/50 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="md:w-72 relative">
            <i className="bi bi-funnel absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300/70"></i>
            <select
              className="w-full pl-12 pr-10 py-3.5 bg-[#081b46]/80 border border-blue-400/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none cursor-pointer text-white font-medium"
              value={specialtyFilter}
              onChange={(e) => setSpecialtyFilter(e.target.value)}
            >
              <option value="All" className="bg-[#081b46] text-white">All Cardiac Specialties</option>
              <option value="Cardiologist" className="bg-[#081b46] text-white">Cardiologist</option>
              <option value="Interventional Cardiologist" className="bg-[#081b46] text-white">Interventional Cardiologist</option>
              <option value="Cardiac Electrophysiologist" className="bg-[#081b46] text-white">Cardiac Electrophysiologist</option>
              <option value="Heart Failure Specialist" className="bg-[#081b46] text-white">Heart Failure Specialist</option>
              <option value="Preventive Cardiologist" className="bg-[#081b46] text-white">Preventive Cardiologist</option>
              <option value="Cardiac Rehabilitation Specialist" className="bg-[#081b46] text-white">Cardiac Rehabilitation Specialist</option>
            </select>
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-blue-300/70">
              <i className="bi bi-chevron-down"></i>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. DOCTORS DISPLAY SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 py-14 flex-grow w-full">
        <div className="mb-8 flex justify-between items-center border-b border-blue-400/20 pb-4">
          <h2 className="text-xl font-bold text-white">
            Available Specialists ({filteredDoctors.length})
          </h2>
          {specialtyFilter !== "All" && (
            <span className="bg-blue-500/20 border border-blue-400/30 text-blue-200 px-3 py-1 rounded-full text-sm font-semibold">
              Filtered by: {specialtyFilter}
            </span>
          )}
        </div>

        {filteredDoctors.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doc, idx) => (
              <Reveal key={doc._id} delay={idx * 70}>
                <div className="glow-card rounded-2xl p-6 flex flex-col justify-between h-full">

                  <div>
                    <div className="flex gap-4 items-start mb-6">
                      <div className="w-20 h-20 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center text-4xl border-2 border-blue-400/35 shadow-sm flex-shrink-0">
                        <i className="bi bi-person-heart"></i>
                      </div>
                      <div>
                        <h3 onClick={() => setSelectedDoctor(doc)} className="text-lg font-bold text-white leading-tight mb-1 hover:text-blue-300 transition cursor-pointer">{doc.name}</h3>
                        <p className="text-blue-300 font-semibold text-sm mb-2">{doc.specialty}</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6 border-t border-b border-blue-400/20 py-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-blue-200/70"><i className="bi bi-briefcase mr-2 text-blue-400"></i>Experience</span>
                        <span className="font-medium text-white">{doc.experience || 'Not Listed'}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-blue-200/70"><i className="bi bi-wallet2 mr-2 text-blue-400"></i>Consultation Fee</span>
                        <span className="font-bold text-blue-200">{doc.fee || 'Consult Clinic'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => setSelectedDoctor(doc)}
                      className="w-1/2 py-2.5 text-center text-sm text-blue-200 bg-white/5 font-bold border border-blue-400/35 rounded-xl hover:bg-white/10 hover:text-white transition-all focus:outline-none"
                    >
                      View Profile
                    </button>
                    <Link
                      to="/login"
                      className="hover-lift w-1/2 py-2.5 text-center text-sm text-white font-bold bg-blue-600 rounded-xl hover:bg-blue-500 shadow-md shadow-blue-600/25 transition-all"
                    >
                      Book Now
                    </Link>
                  </div>

                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="glow-card text-center py-24 rounded-2xl border border-dashed border-blue-400/30">
            <div className="text-5xl text-blue-400/50 mb-4"><i className="bi bi-person-exclamation"></i></div>
            <h3 className="text-xl font-bold text-white mb-1">No specialists match your criteria</h3>
            <p className="text-blue-200/75 text-sm max-w-sm mx-auto">Try checking your spelling or modifying your specialty filter.</p>
            <button
              onClick={() => {setSearchTerm(""); setSpecialtyFilter("All");}}
              className="hover-lift mt-5 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition"
            >
              Reset Search Configuration
            </button>
          </div>
        )}
      </section>

      {/* ================= 4. GLASSMORPHISM DOCTOR MODAL ================= */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-[#040d24]/70 transition-all duration-300">
          <div className="bg-[#0b2357] w-full max-w-lg rounded-3xl shadow-2xl border border-blue-400/30 overflow-hidden relative animate-fade-in">

            <div className="h-2 bg-gradient-to-r from-blue-400 to-indigo-500 w-full"></div>

            <button
              onClick={() => setSelectedDoctor(null)}
              className="absolute top-5 right-5 text-blue-200 hover:text-white p-1.5 bg-white/10 hover:bg-white/20 rounded-full transition"
            >
              <i className="bi bi-x-lg text-sm flex"></i>
            </button>

            <div className="p-6 md:p-8">
              <div className="flex gap-4 items-center mb-6">
                <div className="w-24 h-24 rounded-2xl bg-blue-500/20 text-blue-300 flex items-center justify-center text-5xl border-2 border-blue-400/35 shadow-md">
                  <i className="bi bi-person-heart"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white mb-1">{selectedDoctor.name}</h3>
                  <p className="text-blue-300 font-bold text-sm tracking-wide uppercase">{selectedDoctor.specialty}</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-blue-300/70 mb-2">Professional Brief</h4>
                <p className="text-blue-100/85 text-sm leading-relaxed bg-[#081b46]/70 p-4 rounded-xl border border-blue-400/20">
                  {selectedDoctor.bio || "No professional bio available at this time."}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-[#081b46]/70 p-3 rounded-xl text-center border border-blue-400/20 mb-8">
                <div>
                  <p className="text-[10px] uppercase font-bold text-blue-300/70 tracking-wider">Experience</p>
                  <p className="text-sm font-bold text-white mt-0.5">{selectedDoctor.experience || 'Not Listed'}</p>
                </div>
                <div className="border-l border-blue-400/20">
                  <p className="text-[10px] uppercase font-bold text-blue-300/70 tracking-wider">Session Fee</p>
                  <p className="text-sm font-black text-blue-300 mt-0.5">{selectedDoctor.fee || 'Consult Clinic'}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedDoctor(null)}
                  className="w-1/3 py-3 text-center text-sm text-blue-100 font-bold bg-white/10 rounded-xl hover:bg-white/15 transition"
                >
                  Dismiss
                </button>
                <Link
                  to="/login"
                  className="hover-lift w-2/3 py-3 text-center text-sm text-white font-bold bg-blue-600 rounded-xl hover:bg-blue-500 shadow-lg shadow-blue-600/30 transition"
                >
                  Authorize &amp; Book Slot
                </Link>
              </div>

            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Doctors;
