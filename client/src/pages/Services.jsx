import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../component/Footer';
import Reveal from '../component/Reveal';
import hero from "../assets/images/service-hero-banner.jpg";
import diagImg from "../assets/images/service-checkup.jpg";
import cathImg from "../assets/images/service-cathlab.jpg";
import careImg from "../assets/images/abouthero2.avif";
import arrhythmiaImg from "../assets/images/service-arrhythmia.jpg";
import teamImg from "../assets/images/service-rehab.jpg";
import emergencyImg from "../assets/images/contacthero.webp";
import img1 from "../assets/images/client1.avif";
import img2 from "../assets/images/client2.avif";
import img3 from "../assets/images/client3.avif";

const servicesList = [
  {
    id: 1,
    title: "Heart Check-ups & Prevention",
    icon: "bi-clipboard2-pulse",
    image: diagImg,
    description: "Full cardiac screening, blood pressure, cholesterol and lifestyle plans to prevent heart disease before it starts.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    title: "Interventional Cardiology",
    icon: "bi-heart-pulse",
    image: cathImg,
    description: "Angiography, angioplasty and stenting performed in our modern cath lab to open blocked arteries.",
    color: "from-blue-600 to-indigo-600"
  },
  {
    id: 3,
    title: "Heart Failure Clinic",
    icon: "bi-activity",
    image: careImg,
    description: "Ongoing management, medicine review and monitoring for patients living with heart failure.",
    color: "from-indigo-500 to-blue-600"
  },
  {
    id: 4,
    title: "Arrhythmia & Pacemaker Care",
    icon: "bi-lightning-charge",
    image: arrhythmiaImg,
    description: "Diagnosis and treatment of irregular heartbeats, including pacemaker and device follow-up.",
    color: "from-sky-500 to-blue-600"
  },
  {
    id: 5,
    title: "Cardiac Rehabilitation",
    icon: "bi-person-walking",
    image: teamImg,
    description: "Supervised exercise, diet and counselling programmes that rebuild strength after a heart event.",
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: 6,
    title: "Emergency Cardiac Care",
    icon: "bi-hospital",
    image: emergencyImg,
    description: "Rapid response for chest pain and heart attack with round-the-clock cardiac specialists.",
    color: "from-blue-700 to-indigo-700"
  }
];

const testimonials = [
  {
    id: 1,
    name: "Michael Thompson",
    service: "Angioplasty Patient",
    review: "The level of care I received was outstanding. The booking process was entirely seamless, and Dr. Smith took the time to explain everything clearly. Highly recommend!",
    rating: 5,
    image: img2
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    service: "Heart Failure Patient",
    review: "Living with heart failure was frightening. The team here adjusted my treatment, explained every step and checked in often. I finally feel in control again.",
    rating: 5,
    image: img1
  },
  {
    id: 3,
    name: "David Chen",
    service: "Pacemaker Patient",
    review: "My irregular heartbeat worried me for months. After careful testing and a pacemaker, I am back to walking every morning without fear.",
    rating: 5,
    image: img3
  }
];

const Service = () => {
  return (
    <div className="bg-gradient-to-b from-[#081b46] via-[#0b2357] to-[#07183d] text-blue-100/85 min-h-screen flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white overflow-x-hidden">

      {/* ================= 1. ENHANCED HERO HEADER WITH BG IMAGE ================= */}
      <section
        className="relative text-white min-h-[460px] sm:min-h-[560px] lg:min-h-[640px] flex items-center justify-center py-28 sm:py-36 px-4 text-center overflow-hidden bg-cover bg-[center_20%] border-b border-blue-400/20"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#081b46]/55 via-[#081b46]/35 to-[#081b46]/90 z-0"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#081b46]/60 border border-blue-300/40 text-blue-100 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-4 sm:mb-6 backdrop-blur-md shadow-lg">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-400 animate-pulse"></span>
            Cardiac Services
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black mb-4 sm:mb-6 tracking-tight leading-[1.15] drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
            Comprehensive Care <br className="hidden md:block" />
            <span className="text-blue-300">For Every Stage of Life</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/95 leading-relaxed max-w-2xl mx-auto font-medium px-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
            From routine heart check-ups to advanced procedures, our cardiac team uses modern technology and personal attention to protect your heart.
          </p>
        </div>
      </section>

      {/* ================= 2. ENHANCED SERVICES GRID WITH IMAGES ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full relative z-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesList.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 70}>
              <div className="glow-card rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden flex flex-col group h-full isolate">
                {/* Service Image */}
                <div className="relative h-48 w-full overflow-hidden isolate">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transform-gpu group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b2357] via-[#0b2357]/30 to-transparent pointer-events-none"></div>
                  <div className={`absolute bottom-3 left-6 w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${service.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`bi ${service.icon} text-xl text-white`}></i>
                  </div>
                </div>

                {/* Service Content */}
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-blue-100/80 leading-relaxed mb-6 flex-grow font-medium">
                    {service.description}
                  </p>
                  <Link to="/doctors" className="inline-flex items-center text-blue-300 hover:text-white font-bold group/link mt-auto w-max text-xs sm:text-sm uppercase tracking-wide transition-colors">
                    Find Specialists
                    <i className="bi bi-arrow-right ml-2 transform group-hover/link:translate-x-2 transition-transform"></i>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= 3. ENHANCED HOW IT WORKS ================= */}
      <section className="bg-[#0b255c]/75 py-16 sm:py-24 border-y border-blue-400/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400 mb-3">Simple Process</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 sm:mb-6">Your Path to Healing</h2>
              <p className="text-base sm:text-lg text-blue-100/80 font-medium px-4">Booking an appointment has never been this simple. Skip the waiting room lines and secure your premium care digitally.</p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-12 sm:gap-16 relative">
            <div className="hidden md:block absolute top-12 left-[18%] right-[18%] h-0.5 border-t-2 border-dashed border-blue-400/35 z-0"></div>

            {[
              { step: "01", icon: "bi-hospital", title: "Select a Service", desc: "Choose the cardiac service that fits your current needs, then see the specialists who offer it." },
              { step: "02", icon: "bi-person-badge", title: "Choose a Doctor", desc: "Browse through our verified specialists, read their credentials, and pick your preferred doctor." },
              { step: "03", icon: "bi-calendar2-check", title: "Book & Confirm", desc: "Select an available time slot, confirm your details, and receive instant booking approval." }
            ].map((item, index) => (
              <Reveal key={index} delay={index * 90}>
                <div className="relative z-10 flex flex-col items-center text-center group">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#081b46] border-2 border-blue-400/40 rounded-full flex flex-col items-center justify-center mb-4 sm:mb-6 shadow-[0_10px_30px_rgba(37,99,235,0.25)] group-hover:border-blue-300 group-hover:-translate-y-2 transition-all duration-300 relative">
                    <span className="text-blue-300 text-2xl sm:text-3xl"><i className={`bi ${item.icon}`}></i></span>
                    <div className="absolute -bottom-3 sm:-bottom-4 bg-blue-600 text-white text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 rounded-full shadow-md">
                      STEP {item.step}
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3 mt-4">{item.title}</h3>
                  <p className="text-sm sm:text-base text-blue-100/80 leading-relaxed px-2 sm:px-4 font-medium">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. ENHANCED TESTIMONIALS ================= */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
              <span className="text-blue-400 font-bold uppercase tracking-widest text-xs sm:text-sm mb-3 sm:mb-4 block flex items-center justify-center gap-2">
                <span className="w-6 sm:w-8 h-0.5 bg-blue-400 inline-block"></span> Success Stories
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 sm:mb-6">Patient Perspectives</h2>
              <p className="text-base sm:text-lg text-blue-100/80 font-medium px-4">Don't just take our word for it. Here is what people are saying about their experience with our specialized departments.</p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, idx) => (
              <Reveal key={testimonial.id} delay={idx * 90}>
                <div className="glow-card p-6 sm:p-8 lg:p-10 rounded-[1.5rem] sm:rounded-[2rem] relative flex flex-col h-full">
                  <i className="bi bi-quote absolute top-4 sm:top-6 right-6 sm:right-8 text-5xl sm:text-7xl text-blue-400/15 pointer-events-none font-serif"></i>

                  <div className="flex text-amber-400 mb-4 sm:mb-6 relative z-10 gap-1 text-base sm:text-lg">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`bi ${i < testimonial.rating ? 'bi-star-fill' : 'bi-star'}`}></i>
                    ))}
                  </div>

                  <p className="text-sm sm:text-base text-blue-100/85 leading-relaxed italic mb-8 sm:mb-10 relative z-10 flex-grow font-medium">
                    "{testimonial.review}"
                  </p>

                  <div className="border-t border-blue-400/20 pt-5 sm:pt-6 mt-auto flex items-center gap-3 sm:gap-4 relative z-10">
                    <div className="relative">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover object-top ring-2 ring-blue-400/40 shadow-md flex-shrink-0"
                      />
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-emerald-500 border-2 border-[#081b46] rounded-full flex items-center justify-center">
                        <i className="bi bi-check text-white text-[10px] sm:text-xs"></i>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm sm:text-base leading-tight">{testimonial.name}</h4>
                      <p className="text-[10px] sm:text-xs text-blue-300 font-bold uppercase tracking-wide mt-0.5 sm:mt-1">{testimonial.service}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. ENHANCED CTA ================= */}
      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-gradient-to-br from-[#0e2e75] via-[#0a2259] to-[#081b46] border border-blue-400/30 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-blue-500/30 rounded-full blur-[80px] sm:blur-[100px] transform translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-indigo-500/30 rounded-full blur-[80px] sm:blur-[100px] transform -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

              <div className="relative z-10">
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-4 sm:mb-6 tracking-tight">Not sure where to start?</h2>
                <p className="text-sm sm:text-base md:text-xl text-blue-100 mb-8 sm:mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
                  Our consultant cardiologists are the perfect starting point. They can assess your symptoms and guide your next steps.
                </p>
                <Link to="/doctors" className="hover-lift inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 sm:px-10 py-4 sm:py-5 rounded-xl sm:rounded-2xl text-sm sm:text-lg shadow-[0_0_40px_rgba(37,99,235,0.45)] transition-all duration-300 w-full sm:w-auto">
                  Consult a Cardiologist <i className="bi bi-arrow-right"></i>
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

export default Service;
