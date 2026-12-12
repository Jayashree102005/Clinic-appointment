import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../component/Footer';
import Reveal from '../component/Reveal';
import hero1 from "../assets/images/abouthero1.avif"
import hero2 from "../assets/images/abouthero2.avif"
import img1 from "../assets/images/abimg.jpg"

const About = () => {
  return (
    <div className="bg-gradient-to-b from-[#081b46] via-[#0b2357] to-[#07183d] text-blue-100/85 min-h-screen flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white overflow-x-hidden">

      {/* ================= 1. ENHANCED HERO BANNER ================= */}
      <section className="relative pt-12 pb-16 lg:pb-40 bg-[#081b46] overflow-hidden border-b border-blue-400/20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] sm:w-[1000px] h-[300px] sm:h-[500px] opacity-30 bg-blue-500 blur-[80px] sm:blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            <div className="lg:col-span-5 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-bold tracking-widest uppercase mb-6 shadow-sm backdrop-blur-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-400"></span>
                </span>
                Discover CardioCare
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
                The Standard of <br className="hidden sm:block" />
                <span className="text-blue-400">
                  Modern Cardiology.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-blue-100/80 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                CardioCare brings advanced cardiac technology together with deeply personal care, so every heartbeat gets the attention it deserves.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <Link to="/doctors" className="hover-lift w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-blue-600/25 transition-all text-center">
                  Book an Appointment
                </Link>
                <a href="#timeline" className="hover-lift w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-blue-400/40 text-blue-100 px-8 py-4 rounded-xl font-bold shadow-sm transition-all text-center">
                  Our Journey
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 relative h-[350px] sm:h-[500px] lg:h-[600px] w-full mt-8 lg:mt-0">
              <div className="absolute -right-4 sm:-right-8 -top-4 sm:-top-8 w-48 sm:w-64 h-48 sm:h-64 bg-[radial-gradient(rgba(96,165,250,0.3)_2px,transparent_2px)] [background-size:20px_20px] opacity-60"></div>

              <div className="absolute top-0 right-0 w-[75%] sm:w-[70%] h-[75%] rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 sm:border-8 border-blue-400/25 group z-0 isolate transform-gpu hover:rotate-1 transition-transform duration-700">
                <img
                  src={hero1}
                  alt="Advanced Diagnostics"
                  className="w-full h-full object-cover transform-gpu transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081b46]/70 to-transparent opacity-70 pointer-events-none"></div>
              </div>

              <div className="absolute bottom-0 left-0 w-[65%] sm:w-[60%] h-[60%] rounded-3xl sm:rounded-[2rem] overflow-hidden shadow-2xl border-4 sm:border-8 border-blue-400/30 z-10 group isolate transform-gpu hover:-rotate-1 transition-transform duration-700">
                <img
                  src={hero2}
                  alt="Patient Focused Care"
                  className="w-full h-full object-cover transform-gpu transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= 2. REDESIGNED MISSION & VISION SECTION ================= */}
      <section className="relative py-16 lg:py-24 bg-[#0b255c]/60 overflow-hidden border-b border-blue-400/20">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 font-bold uppercase tracking-widest text-xs mb-4">
                <i className="bi bi-heart-pulse-fill"></i> Our Purpose
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
                Driven by Compassion.{' '}
                <span className="text-blue-400">Defined by Excellence.</span>
              </h2>
              <p className="text-base sm:text-lg text-blue-100/80 leading-relaxed">
                Heart care is more than treating disease; it is about restoring confidence, energy and years of healthy living. Hearts heal here.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* Vision Card */}
            <Reveal delay={80}>
              <div className="glow-card p-8 sm:p-10 rounded-3xl relative overflow-hidden group h-full flex flex-col">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
                <div className="w-14 h-14 bg-blue-500/20 border border-blue-400/30 text-blue-300 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <i className="bi bi-eye-fill"></i>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Our Vision</h3>
                <p className="text-base text-blue-100/80 leading-relaxed">
                  To set a new standard in heart care by combining precise diagnostics, skilled specialists and compassionate follow-up.
                </p>
              </div>
            </Reveal>

            {/* Mission Card */}
            <Reveal delay={160}>
              <div className="glow-card p-8 sm:p-10 rounded-3xl relative overflow-hidden group h-full flex flex-col">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-400 to-blue-500"></div>
                <div className="w-14 h-14 bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <i className="bi bi-bullseye"></i>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Our Mission</h3>
                <p className="text-base text-blue-100/80 leading-relaxed">
                  To make world-class cardiac treatment accessible while building long-term, trusting relationships with every patient.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= 3. OUR STORY SECTION ================= */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <Reveal className="order-2 md:order-1 mt-8 md:mt-0">
            <div className="relative">
              <div className="absolute -left-4 sm:-left-6 -top-4 sm:-top-6 w-full h-full border-2 border-blue-400/25 rounded-2xl sm:rounded-3xl z-0"></div>
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-blue-400/30 shadow-2xl relative z-10 isolate group">
                <img
                  src={img1}
                  alt="Medical team discussing"
                  className="object-cover h-[350px] sm:h-[500px] w-full transform-gpu group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              <div className="hidden lg:block absolute -bottom-6 -right-4 bg-blue-600 text-white p-6 rounded-2xl shadow-xl border-4 border-[#081b46] z-20 hover:-translate-y-2 transition-transform">
                <div className="text-4xl font-black">20+</div>
                <div className="text-sm font-medium mt-1 text-blue-100 uppercase tracking-wide">
                  Years of<br />Excellence
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="order-1 md:order-2">
            <div className="relative z-10">
              <span className="text-blue-400 font-bold uppercase tracking-widest text-xs sm:text-sm mb-4 block flex items-center gap-2">
                <span className="w-6 sm:w-8 h-0.5 bg-blue-400 inline-block"></span> Heritage
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 sm:mb-6 leading-[1.15]">
                A Legacy of Care, <br /> Powered by <span className="text-blue-400">Innovation.</span>
              </h2>
              <p className="text-base sm:text-lg text-blue-100/85 leading-relaxed mb-4 sm:mb-6 font-medium">
                Founded in 2005, our clinic began with one belief: everyone deserves fast, accurate and compassionate heart care.
              </p>
              <p className="text-sm sm:text-base text-blue-200/75 leading-relaxed mb-8 sm:mb-10">
                Today we are a fully equipped cardiac center with a cath lab, echo and stress-test suites, and secure digital records.
              </p>

              <div className="grid grid-cols-2 gap-6 sm:gap-8 pt-6 sm:pt-8 border-t border-blue-400/20">
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-white mb-1 sm:mb-2">50+</div>
                  <div className="text-blue-300 font-bold text-xs sm:text-sm tracking-wide uppercase">Expert Specialists</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-white mb-1 sm:mb-2">98%</div>
                  <div className="text-blue-300 font-bold text-xs sm:text-sm tracking-wide uppercase">Patient Satisfaction</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= 4. REDESIGNED HISTORY TIMELINE ================= */}
      <section id="timeline" className="py-16 lg:py-24 bg-[#0b255c]/75 border-y border-blue-400/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400 mb-3">Our Journey</p>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Milestones of Progress</h2>
              <p className="text-base sm:text-lg text-blue-100/80 font-medium">Tracing our evolution from a singular clinic to a global standard of care.</p>
            </div>
          </Reveal>

          <div className="relative">
            {/* Horizontal connecting line on desktop */}
            <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-blue-500/20 via-blue-400/60 to-blue-500/20 z-0"></div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {[
                { year: '2005', title: 'The Foundation', icon: 'bi-building', desc: 'We opened our doors with a core team of cardiovascular experts and a commitment to patient-first, transparent care.' },
                { year: '2012', title: 'Technological Leap', icon: 'bi-cpu', desc: 'Added a cath lab and AI-assisted ECG and echo reading for faster, more accurate diagnosis.' },
                { year: '2019', title: 'Digital Transformation', icon: 'bi-cloud-check', desc: 'Launched our secure patient portal for online booking, reports and prescriptions.' },
                { year: '2026', title: 'Global Recognition', icon: 'bi-globe-americas', desc: 'Recognised for cardiac care quality and patient safety standards.' }
              ].map((item, index) => (
                <Reveal key={item.year} delay={index * 90}>
                  <div className="flex flex-col items-center text-center h-full group">
                    <div className="w-14 h-14 rounded-full bg-[#081b46] border-2 border-blue-400/60 group-hover:border-blue-300 group-hover:bg-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300 mb-5">
                      <i className={`bi ${item.icon} text-xl text-blue-300 group-hover:text-white transition-colors`}></i>
                    </div>
                    <div className="glow-card p-6 rounded-2xl w-full flex-1 flex flex-col">
                      <span className="inline-block mx-auto px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-xs font-extrabold tracking-wider text-blue-300 mb-3">
                        {item.year}
                      </span>
                      <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                      <p className="text-sm text-blue-100/80 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 5. CORE VALUES SECTION ================= */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Our Core Values</h2>
              <p className="text-base sm:text-lg text-blue-100/80 font-medium">The permanent foundational principles that govern our clinical operations.</p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              { icon: 'bi-person-hearts', color: 'from-blue-500 to-cyan-500', shadow: 'shadow-blue-500/30', title: 'Patient-First Approach', desc: 'Your heart health remains our permanent north star. We tailor every plan to your lifestyle and goals.' },
              { icon: 'bi-shield-check', color: 'from-blue-600 to-indigo-600', shadow: 'shadow-blue-600/30', title: 'Integrity & Security', desc: 'We operate under strict regulatory compliance protocols, ensuring medical data remains completely secure and locked down.' },
              { icon: 'bi-lightbulb', color: 'from-sky-400 to-blue-600', shadow: 'shadow-sky-500/30', title: 'Modern Adaptability', desc: 'Consistently adjusting our routing frameworks and scheduling interfaces to ensure patient access remains seamless and fast.' }
            ].map((value, i) => (
              <Reveal key={i} delay={i * 90}>
                <div className="glow-card p-6 lg:p-8 rounded-[1.5rem] lg:rounded-3xl group h-full">
                  <div className={`w-14 h-14 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl flex items-center justify-center mb-5 lg:mb-6 shadow-lg bg-gradient-to-br ${value.color} ${value.shadow} transform group-hover:rotate-6 transition-transform duration-300`}>
                    <i className={`bi ${value.icon} text-2xl lg:text-3xl text-white`}></i>
                  </div>
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 lg:mb-4">{value.title}</h3>
                  <p className="text-sm lg:text-base text-blue-100/80 leading-relaxed font-medium">{value.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 6. ACCREDITATIONS ================= */}
      <section className="py-10 lg:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-blue-400/20">
        <p className="text-center text-xs lg:text-sm font-bold uppercase tracking-widest text-blue-300/70 mb-6 lg:mb-8">Registered Accreditations & Standards</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 items-center text-center">
          {[
            { icon: 'bi-patch-check-fill', text: 'Joint Commission Accredited' },
            { icon: 'bi-lock-fill', text: 'HIPAA & GDPR Compliant' },
            { icon: 'bi-heart-fill', text: 'American Medical Council' },
            { icon: 'bi-shield-fill-check', text: 'ISO 27001 Certified Data' }
          ].map((badge, i) => (
            <div key={i} className="glow-card flex flex-col items-center justify-center gap-2 lg:gap-3 text-blue-300 hover:text-white p-4 lg:p-6 rounded-2xl cursor-default">
              <i className={`text-3xl lg:text-4xl ${badge.icon}`}></i>
              <span className="font-bold text-xs lg:text-sm tracking-tight text-blue-100">{badge.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 7. CALL TO ACTION ================= */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-gradient-to-br from-[#0e2e75] via-[#0a2259] to-[#081b46] border border-blue-400/30 rounded-[2rem] lg:rounded-[3rem] p-8 sm:p-12 lg:p-20 text-center text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-blue-500/30 rounded-full blur-[80px] lg:blur-[100px] transform translate-x-1/3 -translate-y-1/3"></div>
              <div className="absolute bottom-0 left-0 w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-indigo-500/30 rounded-full blur-[80px] lg:blur-[100px] transform -translate-x-1/3 translate-y-1/3"></div>
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50"></div>

              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 sm:mb-6 tracking-tight">Ready to look after your heart?</h2>
                <p className="text-blue-100 text-base sm:text-lg lg:text-xl mb-8 sm:mb-12 max-w-2xl mx-auto font-medium">
                  Join thousands of patients who trust CardioCare for clear, caring and expert heart treatment.
                </p>
                <Link to="/doctors" className="hover-lift inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 sm:px-10 py-4 sm:py-5 rounded-xl sm:rounded-2xl text-base sm:text-lg shadow-[0_0_40px_rgba(37,99,235,0.45)] transition-all duration-300 w-full sm:w-auto">
                  Find a Doctor Today <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
