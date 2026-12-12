import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer bg-[#061436] border-t border-blue-400/20 text-blue-100/80 pt-16 pb-8 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">

          {/* 1. Brand Section */}
          <div className="md:col-span-12 lg:col-span-5 space-y-6">
            <Link to="/" className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <i className="bi bi-heart-pulse-fill text-blue-400 text-3xl"></i> CardioCare
            </Link>
            <p className="text-blue-200/75 text-base leading-relaxed max-w-sm">
              Advanced cardiac technology and deeply personalized care. Your heart health journey starts here.
            </p>
            {/* Social Media Icons */}
            <div className="flex space-x-3 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-blue-900/60 border border-blue-400/25 flex items-center justify-center text-blue-200 hover:bg-blue-600 hover:text-white hover:border-blue-500 hover:scale-110 transition-all duration-300 shadow-sm">
                <i className="bi bi-facebook text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-blue-900/60 border border-blue-400/25 flex items-center justify-center text-blue-200 hover:bg-sky-500 hover:text-white hover:border-sky-400 hover:scale-110 transition-all duration-300 shadow-sm">
                <i className="bi bi-twitter-x text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-blue-900/60 border border-blue-400/25 flex items-center justify-center text-blue-200 hover:bg-pink-600 hover:text-white hover:border-pink-500 hover:scale-110 transition-all duration-300 shadow-sm">
                <i className="bi bi-instagram text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-blue-900/60 border border-blue-400/25 flex items-center justify-center text-blue-200 hover:bg-red-600 hover:text-white hover:border-red-500 hover:scale-110 transition-all duration-300 shadow-sm">
                <i className="bi bi-youtube text-lg"></i>
              </a>
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="md:col-span-6 lg:col-span-3">
            <h3 className="font-bold mb-6 text-white tracking-wider uppercase text-sm">Explore</h3>
            <ul className="space-y-4 text-blue-100/80 font-medium">
              <li>
                <Link to="/" className="hover:text-blue-300 hover:translate-x-1 transition-all flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400/50 group-hover:bg-blue-300 transition-colors"></span> Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-300 hover:translate-x-1 transition-all flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400/50 group-hover:bg-blue-300 transition-colors"></span> About Us
                </Link>
              </li>
              <li>
                <Link to="/service" className="hover:text-blue-300 hover:translate-x-1 transition-all flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400/50 group-hover:bg-blue-300 transition-colors"></span> Services
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-blue-300 hover:translate-x-1 transition-all flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400/50 group-hover:bg-blue-300 transition-colors"></span> Find a Doctor
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-300 hover:translate-x-1 transition-all flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400/50 group-hover:bg-blue-300 transition-colors"></span> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Contact Info */}
          <div className="md:col-span-6 lg:col-span-4">
            <h3 className="font-bold mb-6 text-white tracking-wider uppercase text-sm">Get in Touch</h3>
            <ul className="space-y-5 text-blue-100/80">
              <li className="flex items-start gap-4 cursor-default">
                <div className="w-10 h-10 rounded-lg bg-blue-900/60 border border-blue-400/25 flex items-center justify-center flex-shrink-0">
                  <i className="bi bi-geo-alt-fill text-blue-300 text-lg"></i>
                </div>
                <div className="pt-1 flex flex-col">
                  <span className="text-white font-bold text-sm mb-1">Our Location</span>
                  <span className="text-sm text-blue-200/75">123 Health Ave, Medical District<br/>New York, NY 10001</span>
                </div>
              </li>
              <li className="flex items-start gap-4 cursor-default">
                <div className="w-10 h-10 rounded-lg bg-blue-900/60 border border-blue-400/25 flex items-center justify-center flex-shrink-0">
                  <i className="bi bi-envelope-fill text-blue-300 text-lg"></i>
                </div>
                <div className="pt-1 flex flex-col">
                  <span className="text-white font-bold text-sm mb-1">Email Support</span>
                  <a href="mailto:support@clinicapp.com" className="text-sm text-blue-200/75 hover:text-blue-300 transition-colors">support@clinicapp.com</a>
                </div>
              </li>
              <li className="flex items-start gap-4 cursor-default">
                <div className="w-10 h-10 rounded-lg bg-blue-900/60 border border-blue-400/25 flex items-center justify-center flex-shrink-0">
                  <i className="bi bi-telephone-fill text-blue-300 text-lg"></i>
                </div>
                <div className="pt-1 flex flex-col">
                  <span className="text-white font-bold text-sm mb-1">24/7 Hotline</span>
                  <a href="tel:+15551234567" className="text-sm text-blue-200/75 hover:text-blue-300 transition-colors">+1 (555) 123-4567</a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-blue-400/20 flex flex-col md:flex-row justify-between items-center gap-4 text-blue-200/65 text-sm">
          <p>&copy; {new Date().getFullYear()} CardioCare. All rights reserved.</p>
          <div className="flex space-x-6 font-medium">
            <Link to="#" className="hover:text-blue-300 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-blue-300 transition-colors">Terms of Service</Link>
            <Link to="#" className="hover:text-blue-300 transition-colors">Cookie Policy</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
