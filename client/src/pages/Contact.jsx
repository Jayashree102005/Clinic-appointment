import React from "react";
import { Link } from 'react-router-dom';
import Footer from "../component/Footer";
import Reveal from "../component/Reveal";
import hero from "../assets/images/contact-hero.jpg";

const Contact = () => {
  return (
    <div className="bg-gradient-to-b from-[#081b46] via-[#0b2357] to-[#07183d] text-blue-100/85 min-h-screen flex flex-col overflow-x-hidden">
      {/* Hero Banner */}
      <section
        className="relative min-h-[65vh] flex items-center justify-center bg-cover bg-[center_25%] border-b border-blue-400/20"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#081b46]/65 via-[#081b46]/50 to-[#081b46]/90"></div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#081b46]/60 border border-blue-300/40 text-blue-100 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
            Contact &amp; Support
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.55)]">
            We&apos;re Here To <span className="text-blue-300">Help</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
            Reach out to our cardiac care team for appointments, heart health questions and guidance.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <Reveal delay={0}>
              <div className="glow-card p-8 rounded-3xl h-full">
                <div className="w-16 h-16 rounded-2xl bg-blue-500/20 border border-blue-400/30 text-blue-300 flex items-center justify-center text-3xl mb-5">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Address</h3>
                <p className="text-blue-100/80 leading-relaxed">
                  123 Medical Avenue,
                  <br />
                  Chennai
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="glow-card p-8 rounded-3xl h-full">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center text-3xl mb-5">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Call Us</h3>
                <p className="text-blue-100/80 leading-relaxed">
                  +1 (555) 123-4567
                  <br />
                  +1 (333) 123-4567
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="glow-card p-8 rounded-3xl h-full">
                <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 flex items-center justify-center text-3xl mb-5">
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Email</h3>
                <p className="text-blue-100/80 leading-relaxed">
                  info@clinicapp.com
                  <br />
                  support@clinicapp.com
                </p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="glow-card p-8 rounded-3xl h-full">
                <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 flex items-center justify-center text-3xl mb-5">
                  <i className="bi bi-clock-fill"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Working Hours</h3>
                <p className="text-blue-100/80 leading-relaxed">
                  Monday - Saturday
                  <br />
                  8:00 AM - 9:00 PM
                </p>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-[#0b255c]/75 border-y border-blue-400/20">
        <div className="max-w-7xl mx-auto px-4">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-blue-400 font-bold uppercase tracking-widest text-xs">
                Find Us
              </span>
              <h2 className="text-4xl font-extrabold text-white mt-2 mb-4">
                Visit Our Heart Center
              </h2>
              <p className="text-blue-100/80 max-w-2xl mx-auto">
                Conveniently located with easy access and ample parking for
                patients and visitors.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="overflow-hidden rounded-3xl border border-blue-400/30 shadow-2xl h-[300px] sm:h-[400px] lg:h-[550px]">
              <iframe
                title="Heart Center Location"
                src="https://maps.google.com/maps?q=chennai&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                className="border-0"
              ></iframe>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4">
          <Reveal>
            <div className="bg-gradient-to-br from-[#0e2e75] via-[#0a2259] to-[#081b46] border border-blue-400/30 rounded-[2rem] sm:rounded-[3rem] p-10 sm:p-14 text-center text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/25 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/25 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
                  Your Heart Is Our Priority
                </h2>
                <p className="text-blue-100/85 text-lg max-w-3xl mx-auto mb-10">
                  Schedule an appointment with our experienced cardiologists and receive personalised, expert care.
                </p>
                <Link
                  to="/doctors"
                  className="hover-lift inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold shadow-[0_0_30px_rgba(37,99,235,0.45)] transition-all"
                >
                  Book Appointment <i className="bi bi-arrow-right"></i>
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

export default Contact;
