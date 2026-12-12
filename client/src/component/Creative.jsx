import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

/* reveal-on-scroll hook */
export const useReveal = () => {
  const ref = useRef(null); const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return [ref, on];
};

/* Anatomical beating heart: lub-dub, flowing blood cells, coronary arteries */
export const RealHeart = ({ className = '', dur = '1.1s', children }) => (
  <svg viewBox="0 0 300 340" className={className} style={{ '--beat': dur }} role="img" aria-label="Beating human heart">
    <defs>
      <radialGradient id="rh-body" cx="40%" cy="30%" r="75%"><stop offset="0" stopColor="#60a5fa"/><stop offset=".45" stopColor="#1d4ed8"/><stop offset="1" stopColor="#0f2557"/></radialGradient>
      <linearGradient id="rh-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3b82f6"/><stop offset="1" stopColor="#1e3a8a"/></linearGradient>
      <linearGradient id="rh-blue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7dd3fc"/><stop offset="1" stopColor="#1d4ed8"/></linearGradient>
      <filter id="rh-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
    </defs>
    <ellipse className="heart-glow" cx="150" cy="200" rx="105" ry="115" fill="#1e40af" filter="url(#rh-glow)"/>
    <ellipse className="heart-ring" cx="150" cy="200" rx="100" ry="110" fill="none" stroke="#1e40af" strokeWidth="2"/>
    <ellipse className="heart-ring" style={{ animationDelay: '.55s' }} cx="150" cy="200" rx="100" ry="110" fill="none" stroke="#1e40af" strokeWidth="2"/>
    <g className="heart-beat">
      <path d="M108 140V18" stroke="url(#rh-blue)" strokeWidth="26" strokeLinecap="round" fill="none"/>
      <path d="M140 112C134 62 98 50 82 86" stroke="url(#rh-blue)" strokeWidth="22" strokeLinecap="round" fill="none"/>
      <path d="M170 116C170 44 254 30 254 104V160" stroke="url(#rh-red)" strokeWidth="32" strokeLinecap="round" fill="none"/>
      <path d="M150 98C112 70 55 92 55 152 55 214 108 264 160 312 175 324 190 314 206 298 256 254 272 206 264 160 257 114 206 82 150 98Z" fill="url(#rh-body)" stroke="#1e3a8a" strokeWidth="2"/>
      <path d="M156 104C150 170 162 240 168 300" stroke="#1e3a8a" strokeWidth="3" fill="none" opacity=".55"/>
      <path d="M150 104C118 130 98 176 112 232M186 112C220 140 236 190 214 250M128 150C140 190 136 224 128 252" stroke="#bfdbfe" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity=".85"/>
      <ellipse cx="108" cy="150" rx="26" ry="42" fill="#fff" opacity=".16" transform="rotate(18 108 150)"/>
      {[0, 1.1, 2.2].map((d) => <circle key={'r' + d} r="5" fill="#fff" stroke="#1e3a8a" strokeWidth="2"><animateMotion dur="3.3s" begin={d + 's'} repeatCount="indefinite" path="M170 150C170 44 254 30 254 104V160"/></circle>)}
      {[0, 1.2, 2.4].map((d) => <circle key={'b' + d} r="5" fill="#fff" stroke="#1d4ed8" strokeWidth="2"><animateMotion dur="3.6s" begin={d + 's'} repeatCount="indefinite" path="M108 18V150"/></circle>)}
    </g>
    {children}
  </svg>
);

/* HOME: tap along with your pulse */
export const PulseTap = () => {
  const [taps, setTaps] = useState([]);
  const tap = () => { const n = Date.now(); setTaps((t) => (t.length && n - t[t.length - 1] > 2500 ? [n] : [...t, n].slice(-9))); };
  const gaps = taps.slice(1).map((t, i) => t - taps[i]);
  const bpm = gaps.length >= 3 ? Math.round(60000 / (gaps.reduce((a, b) => a + b, 0) / gaps.length)) : null;
  const zone = !bpm ? '' : bpm < 60 ? 'Slower than typical resting range' : bpm <= 100 ? 'Within the typical resting range (60–100)' : 'Faster than typical resting range';
  return (
    <section className="max-w-7xl mx-auto px-4 pb-20">
      <div className="pulse-panel rounded-[2rem] p-8 md:p-12 grid lg:grid-cols-2 gap-10 items-center overflow-hidden">
        <div>
          <p className="text-rose-500 font-semibold tracking-wide uppercase text-sm">Try it now</p>
          <h2 className="mt-2 text-4xl md:text-5xl font-bold text-white">Feel your own heartbeat</h2>
          <p className="mt-3 max-w-md">Place two fingers on your wrist, then tap the heart in time with each pulse. After four taps we show your rate.</p>
          <div className="mt-6 flex items-end gap-3">
            <span className="font-display text-7xl font-extrabold text-blue-300 tabular-nums">{bpm ?? '--'}</span><span className="pb-3 font-semibold">BPM</span>
          </div>
          <p className="min-h-6 text-sm">{zone || (taps.length ? `${taps.length} tap${taps.length > 1 ? 's' : ''}, keep going…` : 'Waiting for your first tap')}</p>
          <p className="mt-3 text-xs opacity-70">For fun and awareness only, not a medical measurement.</p>
          {taps.length > 0 && <button onClick={() => setTaps([])} className="mt-3 text-sm font-semibold text-blue-600 underline">Reset</button>}
        </div>
        <button onClick={tap} aria-label="Tap to the rhythm of your pulse" className="mx-auto block w-64 sm:w-72 active:scale-95 transition-transform select-none">
          <RealHeart dur={bpm ? `${60 / bpm}s` : '1.1s'} className="w-full h-auto drop-shadow-xl" />
        </button>
      </div>
    </section>
  );
};

/* ABOUT: care journey along a drawing ECG line */
export const Journey = () => {
  const [ref, on] = useReveal();
  const steps = [['bi-chat-heart', 'Listen', 'We begin with your story, symptoms and family history.'], ['bi-activity', 'Diagnose', 'ECG, echo and stress tests give a clear picture.'], ['bi-heart-pulse', 'Treat', 'A personal plan, from medicines to procedures.'], ['bi-emoji-smile', 'Recover', 'Follow-up and rehab until you feel yourself again.']];
  return (
    <section ref={ref} className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center max-w-2xl mx-auto"><h2 className="text-4xl md:text-5xl font-bold text-white">Your journey, beat by beat</h2><p className="mt-3">Four steps that guide every patient from first visit to full recovery.</p></div>
      <div className="relative mt-14">
        <svg viewBox="0 0 1000 80" preserveAspectRatio="none" className="hidden lg:block absolute inset-x-0 top-4 w-full h-20" aria-hidden="true">
          <path className={`journey-line ${on ? 'draw' : ''}`} d="M0 40H150L175 40 195 8 220 72 245 22 262 40H420L445 40 465 8 490 72 515 22 532 40H690L715 40 735 8 760 72 785 22 802 40H1000" fill="none" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-0 lg:pt-24">
          {steps.map(([ic, t, d], i) => (
            <div key={t} style={{ transitionDelay: `${i * 220}ms` }} className={`glow-card rounded-2xl p-6 text-center transition-all duration-700 ${on ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <span className="mx-auto grid place-items-center w-14 h-14 rounded-full bg-blue-900 text-white shadow-lg beat"><i className={`bi ${ic} text-2xl`}></i></span>
              <p className="mt-4 text-xs font-bold text-blue-300">STEP {i + 1}</p><h3 className="text-2xl text-white">{t}</h3><p className="mt-2 text-sm">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* SERVICES: explore the heart, pick a part to see the care for it */
export const Anatomy = () => {
  const parts = [
    ['Arteries', 'Interventional Cardiology', 'Angiography, angioplasty and stenting reopen narrowed arteries.', 118, 190],
    ['Electrical system', 'Arrhythmia & Pacemaker', 'Care for irregular rhythms, with pacemaker follow-up.', 196, 150],
    ['Chambers', 'Heart Failure Clinic', 'Monitoring and medicine review when the heart pumps weakly.', 170, 250],
    ['Whole heart', 'Heart Check-ups', 'Screening of blood pressure, cholesterol and rhythm.', 150, 205],
  ];
  const [i, setI] = useState(0); const p = parts[i];
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center max-w-2xl mx-auto"><h2 className="text-4xl md:text-5xl font-bold text-white">Explore the heart</h2><p className="mt-3">Choose a part of the heart to see which of our services looks after it.</p></div>
      <div className="mt-12 grid lg:grid-cols-2 gap-10 items-center">
        <RealHeart className="w-72 sm:w-80 mx-auto h-auto drop-shadow-xl">
          <g key={i}><circle cx={p[3]} cy={p[4]} r="10" fill="#fff" stroke="#2563eb" strokeWidth="4"/><circle className="spot-ping" cx={p[3]} cy={p[4]} r="10" fill="none" stroke="#2563eb" strokeWidth="3"/></g>
        </RealHeart>
        <div>
          <div className="flex flex-wrap gap-2">{parts.map((x, k) => <button key={x[0]} onClick={() => setI(k)} className={`rounded-full px-5 py-2 font-semibold border transition ${k === i ? 'bg-blue-600 text-white border-blue-600 shadow-lg' : 'border-blue-300 text-blue-300 hover:bg-blue-50'}`}>{x[0]}</button>)}</div>
          <div key={'t' + i} className="glow-card !transform-none rounded-2xl p-7 mt-6 fade-up"><p className="text-sm font-bold text-rose-500 uppercase">Cared for by</p><h3 className="mt-1 text-3xl text-white">{p[1]}</h3><p className="mt-3">{p[2]}</p><Link to="/doctors" className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-300">Find a specialist <i className="bi bi-arrow-right"></i></Link></div>
        </div>
      </div>
    </section>
  );
};

/* DOCTORS: flip cards of daily heart habits */
export const Habits = () => (
  <section className="max-w-7xl mx-auto px-4 py-20">
    <div className="text-center max-w-2xl mx-auto"><h2 className="text-4xl md:text-5xl font-bold text-white">Small habits, strong hearts</h2><p className="mt-3">Hover or tap a card to flip it.</p></div>
    <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {[['bi-person-walking', 'Move daily', 'Aim for about 30 minutes of brisk activity on most days.'], ['bi-droplet-half', 'Go easy on salt', 'Less salt helps keep blood pressure in a healthy range.'], ['bi-moon-stars', 'Sleep well', 'Regular, restful sleep supports your heart and mood.'], ['bi-clipboard2-pulse', 'Know your numbers', 'Check blood pressure and cholesterol at routine visits.']].map(([ic, t, d]) => (
        <div key={t} tabIndex={0} className="flip h-52"><div className="flip-in">
          <div className="flip-f glow-card !transform-none rounded-2xl grid place-items-center text-center"><div><i className={`bi ${ic} text-5xl text-blue-700 beat`}></i><h3 className="mt-3 text-xl text-white">{t}</h3></div></div>
          <div className="flip-b rounded-2xl p-6 grid place-items-center text-center text-white bg-gradient-to-br from-blue-600 to-blue-800"><p className="font-medium">{d}</p></div>
        </div></div>
      ))}
    </div>
  </section>
);

/* CONTACT: emergency radar */
export const Radar = () => (
  <section className="max-w-7xl mx-auto px-4 py-20">
    <div className="rounded-[2rem] border border-rose-200 bg-gradient-to-br from-rose-50 to-white p-8 md:p-12 grid md:grid-cols-[auto_1fr] gap-10 items-center">
      <div className="relative w-52 h-52 mx-auto grid place-items-center" aria-hidden="true">
        {[0, 0.8, 1.6].map((d) => <span key={d} className="ping-r absolute inset-0 rounded-full border-2 border-blue-800/60" style={{ animationDelay: d + 's' }}></span>)}
        <span className="relative grid place-items-center w-24 h-24 rounded-full bg-blue-900 text-white shadow-xl beat"><i className="bi bi-telephone-fill text-4xl"></i></span>
      </div>
      <div><h2 className="text-3xl md:text-4xl text-white">Chest pain? Do not wait.</h2><p className="mt-3 max-w-xl">Pain or pressure in the chest, trouble breathing or pain spreading to the arm or jaw needs urgent care. Call your local emergency number right away, then reach our 24/7 cardiac hotline.</p><a href="tel:+15551234567" className="mt-6 inline-flex items-center gap-3 rounded-full bg-rose-500 text-white px-7 py-3 font-bold shadow-lg !text-white"><i className="bi bi-telephone-fill"></i>+1 (555) 123-4567</a></div>
    </div>
  </section>
);

/* background floating hearts for every page */
export const FloatingHearts = () => null;

/* Holographic heart: glowing blue anatomy, red core, scan beam, orbit rings */
export const HoloHeart = ({ className = '', dur = '1.1s', layer = 'all' }) => {
  const body = 'M150 98C112 70 55 92 55 152 55 214 108 264 160 312 175 324 190 314 206 298 256 254 272 206 264 160 257 114 206 82 150 98Z';
  return (
    <svg viewBox="0 0 300 340" className={className} style={{ '--beat': dur }} role="img" aria-label="Holographic heart">
      <defs>
        <radialGradient id="hh-b" cx="45%" cy="35%" r="70%"><stop offset="0" stopColor="#9fe0ff" stopOpacity=".95"/><stop offset=".5" stopColor="#2f7bff" stopOpacity=".6"/><stop offset="1" stopColor="#0a2a7a" stopOpacity=".35"/></radialGradient>
        <radialGradient id="hh-r" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ff5b6e" stopOpacity=".95"/><stop offset="1" stopColor="#ff2d4a" stopOpacity="0"/></radialGradient>
        <linearGradient id="hh-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fe3ff" stopOpacity="0"/><stop offset="1" stopColor="#7fe3ff" stopOpacity=".9"/></linearGradient>
        <filter id="hh-g" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter>
        <clipPath id="hh-c"><path d={body}/></clipPath>
      </defs>
      <ellipse className="heart-glow" cx="150" cy="200" rx="110" ry="120" fill="#2f7bff" filter="url(#hh-g)"/>
      <ellipse className="orbit" cx="150" cy="200" rx="138" ry="40" fill="none" stroke="#7fe3ff" strokeWidth="1.5" strokeDasharray="4 8" transform="rotate(-18 150 200)"/>
      <ellipse className="orbit rev" cx="150" cy="200" rx="120" ry="30" fill="none" stroke="#ff5b6e" strokeWidth="1.2" strokeDasharray="2 9" transform="rotate(24 150 200)"/>
      <g className="heart-beat">
        <path d="M108 140V18M140 112C134 62 98 50 82 86" stroke="#7fe3ff" strokeWidth="18" strokeLinecap="round" fill="none" opacity=".55"/>
        <path d="M170 116C170 44 254 30 254 104V160" stroke="#ff7d8c" strokeWidth="24" strokeLinecap="round" fill="none" opacity=".6"/>
        <path d={body} fill="url(#hh-b)" stroke="#9fe8ff" strokeWidth="2.5"/>
        <g clipPath="url(#hh-c)">
          <ellipse className="core" cx="150" cy="205" rx="62" ry="70" fill="url(#hh-r)"/>
          <path d="M60 140H240M58 180H262M66 220H250M90 258H226M120 290H196M110 90V310M150 90V320M190 90V310M230 100V280" stroke="#bff0ff" strokeWidth=".8" opacity=".35" fill="none"/>
          <path d="M150 104C118 130 98 176 112 232M186 112C220 140 236 190 214 250M128 150C140 190 136 224 128 252" stroke="#ff9aa8" strokeWidth={layer === 'arteries' ? 5 : 2.5} strokeLinecap="round" fill="none" opacity={layer === 'electric' ? .25 : 1}/>
          <path d="M150 112L168 168 140 196 176 240" stroke="#ffe27a" strokeWidth={layer === 'electric' ? 5 : 2} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={layer === 'arteries' ? .2 : .9} className={layer === 'electric' ? 'spark' : ''}/>
          <rect className="scan" x="40" y="0" width="240" height="46" fill="url(#hh-s)"/>
        </g>
      </g>
      {[40, 90, 215, 262].map((x, i) => <circle key={x} className="mote" cx={x} cy={300 - i * 30} r="2.5" fill="#9fe8ff" style={{ animationDelay: i * 0.8 + 's' }}/>)}
    </svg>
  );
};

/* HOME: live cardiac monitor HUD */
export const HoloMonitor = () => {
  const [v, setV] = useState({ bpm: 72, sys: 118, dia: 76, o2: 98 });
  const [layer, setLayer] = useState('all');
  useEffect(() => { const id = setInterval(() => setV({ bpm: 70 + Math.round(Math.random() * 5), sys: 116 + Math.round(Math.random() * 4), dia: 75 + Math.round(Math.random() * 3), o2: 97 + Math.round(Math.random() * 2) }), 1400); return () => clearInterval(id); }, []);
  const wave = [0, 200, 400, 600].map((o) => `M${o} 40H${o + 60}L${o + 70} 40 ${o + 80} 12 ${o + 92} 68 ${o + 104} 26 ${o + 112} 40H${o + 200}`).join(' ');
  const stats = [['bi-heart-pulse-fill', 'Heart rate', v.bpm, 'BPM'], ['bi-droplet-half', 'Blood pressure', `${v.sys}/${v.dia}`, 'mmHg'], ['bi-lungs', 'Oxygen', v.o2, '% SpO₂'], ['bi-activity', 'Rhythm', 'Sinus', 'regular']];
  return (
    <section className="band hud-bg py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto"><p className="text-sm font-semibold tracking-widest uppercase text-cyan-300">Cardiac monitor</p><h2 className="mt-2 text-4xl md:text-5xl font-bold text-white">See your heart in real time</h2><p className="mt-3">A glimpse of how we watch rhythm, pressure and oxygen during every visit. Values shown are a demo.</p></div>
        <div className="mt-10 grid lg:grid-cols-[1fr_auto_1fr] gap-6 items-center">
          <div className="hud-panel p-5"><p className="text-xs uppercase tracking-widest text-cyan-300">ECG · Lead II</p>
            <svg viewBox="0 0 400 80" className="w-full h-24 mt-2" aria-hidden="true"><g className="ecg-run"><path d={wave} fill="none" stroke="#5eead4" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/></g></svg>
            <div className="grid grid-cols-2 gap-3 mt-3">{stats.slice(0, 2).map(([i, l, n, u]) => <div key={l} className="hud-stat"><i className={`bi ${i} text-rose-400`}></i><span className="text-xs">{l}</span><b className="text-2xl text-white font-display">{n}</b><span className="text-xs">{u}</span></div>)}</div>
          </div>
          <div className="relative w-72 sm:w-80 mx-auto"><HoloHeart className="w-full h-auto" layer={layer} dur={`${60 / v.bpm}s`}/></div>
          <div className="hud-panel p-5"><p className="text-xs uppercase tracking-widest text-cyan-300">Scan layer</p>
            <div className="flex flex-wrap gap-2 mt-3">{[['all', 'Full heart'], ['arteries', 'Arteries'], ['electric', 'Electrical']].map(([k, t]) => <button key={k} onClick={() => setLayer(k)} className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition ${layer === k ? 'bg-cyan-400 text-slate-900 border-cyan-300' : 'border-cyan-300/50 text-cyan-200 hover:bg-white/10'}`}>{t}</button>)}</div>
            <div className="grid grid-cols-2 gap-3 mt-4">{stats.slice(2).map(([i, l, n, u]) => <div key={l} className="hud-stat"><i className={`bi ${i} text-cyan-300`}></i><span className="text-xs">{l}</span><b className="text-2xl text-white font-display">{n}</b><span className="text-xs">{u}</span></div>)}</div>
            <p className="mt-4 text-xs opacity-70">Tap a layer to highlight arteries or the heart’s electrical path.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
