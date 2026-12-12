import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL;

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'patient'
  });

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/auth/signup`, {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role
      });

      setIsLoading(false);
      alert(response.data.message || "Account created successfully! Please log in.");
      navigate('/login');
    } catch (err) {
      setIsLoading(false);
      if (err.response && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please check your backend server.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#081b46] via-[#0b2357] to-[#07183d] px-4 py-12 relative overflow-hidden">
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full glow-card rounded-3xl p-8 sm:p-10 relative z-10 backdrop-blur-md animate-fade-in">
        <div className="flex justify-center mb-6">
          <Link to="/" className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <i className="bi bi-heart-pulse-fill text-blue-400 beat"></i> CardioCare
          </Link>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-extrabold text-white mb-2">Create Your Account</h2>
          <p className="text-blue-200/75 text-sm">Join CardioCare to book cardiology visits and view heart reports.</p>
        </div>

        {error && (
          <div className="mb-6 bg-rose-500/15 border border-rose-400/40 text-rose-200 px-4 py-3 rounded-xl flex items-start gap-3 shadow-sm">
            <i className="bi bi-exclamation-octagon-fill text-xl mt-0.5 text-rose-400"></i>
            <div>
              <p className="font-bold text-sm text-white">Registration Error</p>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-blue-100 mb-1.5">Full Name</label>
            <div className="relative">
              <i className="bi bi-person absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300/70"></i>
              <input
                type="text"
                name="name"
                required
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/45 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-blue-100 mb-1.5">Email Address</label>
            <div className="relative">
              <i className="bi bi-envelope absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300/70"></i>
              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/45 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-blue-100 mb-1.5">Password</label>
            <div className="relative">
              <i className="bi bi-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300/70"></i>
              <input
                type="password"
                name="password"
                required
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/45 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-blue-100 mb-1.5">Confirm Password</label>
            <div className="relative">
              <i className="bi bi-shield-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300/70"></i>
              <input
                type="password"
                name="confirmPassword"
                required
                placeholder="Repeat your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/45 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="hover-lift w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition flex justify-center items-center gap-2 mt-4"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Registering...
              </>
            ) : (
              <>
                Create Account <i className="bi bi-person-plus-fill"></i>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-blue-400/20 pt-6">
          <p className="text-blue-200/75 text-sm">
            Already have an account? <Link to="/login" className="text-blue-300 font-bold hover:text-white hover:underline">Log in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
