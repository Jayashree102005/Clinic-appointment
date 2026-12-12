import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Footer from "../component/Footer";
import Reveal from "../component/Reveal";
import homebg from "../assets/images/home bg.webp"
import lobby from "../assets/images/servicehero.avif"
import dr1 from "../assets/images/doctor1.avif"
import dr2 from "../assets/images/doctor2.avif"
import dr3 from "../assets/images/doctor3.webp"
import c1 from "../assets/images/client2.avif"
import heroVideo from "../assets/hero-banner.mp4"

const Count = ({ to, suffix = '' }) => {
  const ref = useRef(null); const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return; let r;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); let t0;
      const step = (t) => { t0 = t0 || t; const p = Math.min((t - t0) / 1400, 1); setN(Math.round(to * p)); if (p < 1) r = requestAnimationFrame(step); };
      r = requestAnimationFrame(step); }, { threshold: 0.5 });
    io.observe(el); return () => { io.disconnect(); cancelAnimationFrame(r); };
  }, [to]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
};

const services = [
  ['bi-clipboard2-pulse', 'Heart Check-ups', 'Full cardiac screening, blood pressure and cholesterol checks.'],
  ['bi-heart-pulse', 'Interventional Cardiology', 'Angiography, angioplasty and stenting in our cath lab.'],
  ['bi-activity', 'Heart Failure Clinic', 'Ongoing monitoring and medicine review for heart failure.'],
  ['bi-lightning-charge', 'Arrhythmia & Pacemaker', 'Care for irregular heartbeats and pacemaker follow-up.'],
  ['bi-person-walking', 'Cardiac Rehabilitation', 'Supervised exercise and counselling after a heart event.'],
  ['bi-hospital', 'Emergency Cardiac Care', 'Rapid response for chest pain, around the clock.'],
];
const tech = [
  ['bi-activity', 'Digital ECG & Holter', 'Rhythm recording and AI-assisted reading.'],
  ['bi-soundwave', 'Echocardiography', 'Clear ultrasound images of your heart’s structure.'],
  ['bi-speedometer2', 'Stress testing (TMT)', 'Heart performance checked under exercise.'],
  ['bi-journal-medical', 'Online reports', 'Results and prescriptions in your patient dashboard.'],
];

const Home = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const visionaries = [
    { name: 'Dr. Jonathan Hayes', specialty: 'Senior Interventional Cardiologist', img: dr1, exp: '35+ Years of Experience', credential: 'M.D., D.M. Cardiology', vision: '"Every heartbeat deserves expert, unhurried attention."', fullBio: "Dr. Hayes has performed thousands of angioplasty and stenting procedures and leads our cath lab. He believes in explaining every step so patients and families feel confident about their care." },
    { name: 'Dr. Sarah Jenkins', specialty: 'Consultant Cardiologist', img: dr2, exp: '30+ Years of Experience', credential: 'M.D., F.A.C.C.', vision: '"Prevention is the best treatment for the heart."', fullBio: "Dr. Jenkins focuses on preventive cardiology and heart failure care. She builds long-term plans around blood pressure, cholesterol and lifestyle, and follows each patient closely." },
    { name: 'Dr. Marcus Reynolds', specialty: 'Cardiac Electrophysiologist', img: dr3, exp: '25+ Years of Experience', credential: 'M.D., D.M. Electrophysiology', vision: '"Steady rhythm, steady life."', fullBio: "Dr. Reynolds treats irregular heartbeats and manages pacemaker and device clinics. His patients value his calm approach and clear, jargon-free advice." }
  ];

  return (
    <>
    <div className="bg-gradient-to-b from-[#081b46] via-[#0b2357] to-[#07183d] text-blue-100/85 min-h-screen">
      {/* HERO */}
      <section className="home-hero relative overflow-hidden bg-[#081b46]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(45rem 30rem at 75% 35%, rgba(59,130,246,.32), transparent 70%), radial-gradient(28rem 22rem at 20% 25%, rgba(37,99,235,.22), transparent 70%)' }}></div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-blue-300 font-medium tracking-wide">Cardiology &amp; heart care center</p>
            <h1 className="mt-4 text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">Healthy Heart.<br />Expert Care.<br /><span className="text-blue-400">Better Life.</span></h1>
            <svg viewBox="0 0 400 50" className="mt-5 w-80 h-12" aria-hidden="true"><path className="ecg-line" fill="none" stroke="#1e40af" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" d="M0 28H120L135 28 150 6 170 46 188 14 200 28H400"/></svg>
            <p className="mt-3 max-w-md text-lg">Advanced cardiac care for you and your family, from heart check-ups to emergency treatment, with a patient-first approach.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/doctors" className="hover-lift bg-blue-600 hover:bg-blue-500 text-white px-7 py-3.5 font-semibold rounded-lg transition-colors"><i className="bi bi-calendar2-check mr-2"></i>Book appointment</Link>
              <Link to="/service" className="hover-lift rounded-full border border-blue-400/60 text-blue-200 px-7 py-3.5 font-semibold hover:bg-white/10 transition-colors">Explore services</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {[['bi-person-badge', 'Expert cardiologists'], ['bi-cpu', 'Cath lab & imaging'], ['bi-person-heart', 'Personalized care']].map(([i, t]) => (
                <span key={t} className="glow-card !transform-none flex items-center gap-2 rounded-lg px-4 py-2 text-sm text-blue-100"><i className={`bi ${i} text-blue-300`}></i>{t}</span>
              ))}
            </div>
          </div>
          <div className="relative h-[28rem] lg:h-[34rem] flex items-center justify-center">
            <video
              src={heroVideo}
              autoPlay
              loop
              muted
              playsInline
              className="hero-mask w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white">Complete heart care under one roof</h2>
            <p className="mt-3">From prevention to procedures and rehabilitation, your whole heart journey is looked after by one dedicated team.</p>
          </div>
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(([ic, t, d], idx) => (
            <Reveal key={t} delay={idx * 70}>
              <Link to="/service" className="glow-card group rounded-2xl p-7 text-center block h-full">
                <span className="mx-auto grid place-items-center w-16 h-16 rounded-full border border-blue-400/50 bg-blue-500/10 shadow-[0_0_30px_-4px_rgba(91,145,251,.6)] group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-300"><i className={`bi ${ic} text-3xl text-blue-300`}></i></span>
                <h3 className="mt-5 text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">{t}</h3>
                <p className="mt-2 text-sm">{d}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-blue-300 font-medium">Learn more <i className="bi bi-arrow-right group-hover:translate-x-1 transition-transform"></i></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="border-y border-blue-400/20 bg-[#0b255c]/80">
        <div className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative group overflow-hidden rounded-3xl isolate">
              <div className="absolute -inset-4 rounded-3xl bg-blue-500/20 blur-3xl pointer-events-none"></div>
              <img src={homebg} alt="Cardiac monitoring ward" className="relative rounded-3xl w-full h-80 lg:h-96 object-cover border border-blue-400/30 transform-gpu group-hover:scale-[1.03] transition-transform duration-700" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white">Cardiac technology that drives better outcomes</h2>
              <p className="mt-3 max-w-lg">Modern heart diagnostics help us find answers sooner and treat you with more precision.</p>
              <div className="mt-8 grid sm:grid-cols-2 gap-5">
                {tech.map(([ic, t, d]) => (
                  <div key={t} className="hover-lift flex gap-3 p-3 rounded-xl border border-transparent hover:border-blue-500/30 hover:bg-blue-500/5 transition-all"><i className={`bi ${ic} text-2xl text-blue-300`}></i><div><h3 className="font-semibold text-white font-sans text-base">{t}</h3><p className="text-sm">{d}</p></div></div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Compassionate care. <span className="text-blue-400">Clinical excellence.</span></h2>
            <p className="mt-4 max-w-lg">Our cardiologists combine proven experience with modern tools, so every patient gets a clear heart-health plan and the time to understand it.</p>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[[30, '+', 'Years of service'], [10000, '+', 'Hearts treated'], [50, '+', 'Specialists'], [98, '%', 'Satisfaction']].map(([n, sx, l]) => (
                <div key={l} className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/15 hover:border-blue-400/40 transition-colors"><p className="font-display text-3xl font-bold text-blue-300"><Count to={n} suffix={sx} /></p><p className="text-xs">{l}</p></div>
              ))}
            </div>
            <Link to="/about" className="hover-lift mt-8 inline-block rounded-full border border-blue-400/60 text-blue-200 px-7 py-3 font-semibold hover:bg-white/10 transition-colors">Learn more about us</Link>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="overflow-hidden rounded-3xl border border-blue-400/30 group isolate">
            <img src={lobby} alt="Clinic reception and lobby" className="w-full h-80 lg:h-96 object-cover transform-gpu group-hover:scale-[1.03] transition-transform duration-700" />
          </div>
        </Reveal>
      </section>

      {/* SPECIALISTS */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Cardiology Leadership</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold text-white">Meet our heart specialists</h2>
            <p className="mt-3 text-slate-300">Highly qualified, experienced and caring cardiologists dedicated to your heart health.</p>
          </div>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {visionaries.map((d, idx) => (
            <Reveal key={d.name} delay={idx * 90}>
              <button
                onClick={() => setSelectedDoctor(d)}
                className="glow-card group rounded-2xl overflow-hidden flex flex-col text-left border border-blue-400/25 bg-[#0c2660]/75 w-full h-full isolate"
              >
              <div className="relative h-96 w-full overflow-hidden isolate">
                <img
                  src={d.img}
                  alt={d.name}
                  className="w-full h-full object-cover object-top transform-gpu group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c2660] via-[#0c2660]/15 to-transparent pointer-events-none"></div>
                <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-blue-600/95 px-3 py-1 text-xs font-semibold text-white shadow-md">
                  <i className="bi bi-award"></i> {d.credential}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-display text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">{d.name}</h3>
                <p className="text-sm font-medium text-blue-300 mt-1">{d.specialty}</p>
                <p className="text-xs text-slate-400 mt-2 flex items-center gap-1.5">
                  <i className="bi bi-clock text-blue-400"></i> {d.exp}
                </p>
                <p className="mt-4 text-sm text-slate-300 italic line-clamp-2 flex-1">{d.vision}</p>
                <div className="mt-5 pt-4 border-t border-blue-500/20 flex items-center justify-between text-sm font-semibold text-blue-300">
                  <span>View profile &amp; bio</span>
                  <i className="bi bi-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </div>
              </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PATIENT STORIES */}
      <section className="max-w-3xl mx-auto px-4 pb-20">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Patient Testimonial</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold text-white">What our patients say</h2>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <figure className="mt-10 glow-card rounded-3xl p-8 md:p-10 text-center">
            <div className="text-amber-400 text-lg" aria-label="5 out of 5 stars">{'★★★★★'}</div>
            <blockquote className="mt-4 text-lg md:text-xl text-white/90 leading-relaxed">
              “Booking was easy and the cardiac team followed up at every step of my recovery.”
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-center gap-3">
              <img src={c1} alt="Robert Anderson" className="w-12 h-12 rounded-full object-cover object-top ring-2 ring-blue-400/50" />
              <div className="text-left">
                <p className="font-bold text-white">Robert Anderson</p>
                <p className="text-xs text-blue-300">Bypass Recovery</p>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* WARNING SIGNS */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <Reveal>
        <div className="rounded-3xl border border-rose-500/30 bg-gradient-to-r from-rose-950/60 to-[#0a1a3a] p-8 md:p-12 grid lg:grid-cols-[1.3fr_1fr] gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl text-white">Know the warning signs</h2>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {['Chest pain or pressure', 'Shortness of breath', 'Pain in the arm, jaw or back', 'Sudden dizziness or cold sweat'].map((t) => (
                <li key={t} className="flex items-center gap-3"><i className="bi bi-exclamation-circle-fill text-rose-400"></i>{t}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm">If you notice these signs, call your local emergency number straight away. Do not wait for an appointment.</p>
          </div>
          <div className="text-center">
            <Link to="/contact" className="hover-lift inline-block bg-blue-600 hover:bg-blue-500 text-white px-7 py-3 font-semibold rounded-lg transition-colors">Emergency contact details</Link>
          </div>
        </div>
        </Reveal>
      </section>

      <Link to="/doctors" className="hover-lift fixed bottom-5 right-5 z-40 rounded-full bg-blue-700 hover:bg-blue-600 text-white px-6 py-3 font-semibold shadow-xl transition-colors">Book a visit</Link>


        <Footer/>

        {/* Biography Modal Popup */}
        {selectedDoctor && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div 
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
              onClick={() => setSelectedDoctor(null)}
            ></div>
            
            <div className="relative bg-white rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl z-10 transform transition-all">
              <button 
                onClick={() => setSelectedDoctor(null)}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-black/10 text-gray-800 hover:bg-black/20 hover:text-black transition-colors z-20"
                aria-label="Close modal"
              >
                <i className="bi bi-x-lg text-xl"></i>
              </button>

              <div className="flex flex-col md:flex-row h-full max-h-[90vh] overflow-y-auto">
                <div className="w-full md:w-2/5 h-64 md:h-auto shrink-0">
                  <img 
                    src={selectedDoctor.img} 
                    alt={selectedDoctor.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="w-full md:w-3/5 p-6 md:p-8 flex flex-col">
                  <h3 className="text-3xl font-extrabold text-gray-900 mb-2">{selectedDoctor.name}</h3>
                  <p className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-6">{selectedDoctor.specialty}</p>
                  
                  <div className="space-y-4 mb-6 pb-6 border-b border-gray-100 bg-gray-50 p-4 rounded-xl">
                    <p className="text-gray-700 text-sm flex items-start">
                      <i className="bi bi-award-fill text-blue-500 mr-3 text-lg mt-0.5"></i> 
                      <span><strong className="block text-gray-900 mb-1">Credentials</strong> {selectedDoctor.credential}</span>
                    </p>
                    <p className="text-gray-700 text-sm flex items-start">
                      <i className="bi bi-clock-fill text-blue-500 mr-3 text-lg mt-0.5"></i> 
                      <span><strong className="block text-gray-900 mb-1">Experience</strong> {selectedDoctor.exp}</span>
                    </p>
                  </div>
                  
                  <div className="flex-grow">
                    <h4 className="text-gray-900 font-bold mb-3 text-lg">About</h4>
                    <p className="text-gray-600 text-base leading-relaxed">
                      {selectedDoctor.fullBio}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Home;