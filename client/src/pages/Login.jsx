import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL;

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, {
        email,
        password
      });

      const { user, token } = response.data;

      login({ ...user, token });
      localStorage.setItem('clinic_token', token);
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      setIsLoading(false);

      if (user.role === 'admin') {
        navigate('/admin');
      } else if (user.role === 'patient') {
        navigate('/patient-dashboard');
      } else if (user.role === 'doctor') {
        navigate('/doctor-dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      setIsLoading(false);
      if (err.response && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Network error. Make sure the backend server is running.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#081b46] via-[#0b2357] to-[#07183d] px-4 py-12 relative overflow-hidden">
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full glow-card rounded-3xl p-8 sm:p-10 relative z-10 backdrop-blur-md animate-fade-in">
        <div className="flex justify-center mb-8">
          <Link to="/" className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <i className="bi bi-heart-pulse-fill text-blue-400 beat"></i> CardioCare
          </Link>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-extrabold text-white mb-2">Welcome Back</h2>
          <p className="text-blue-200/75 text-sm">Sign in to access your CardioCare heart health portal.</p>
        </div>

        {error && (
          <div className="mb-6 bg-rose-500/15 border border-rose-400/40 text-rose-200 px-4 py-3 rounded-xl flex items-start gap-3 shadow-sm">
            <i className="bi bi-exclamation-octagon-fill text-xl mt-0.5 text-rose-400"></i>
            <div>
              <p className="font-bold text-sm text-white">Login Failed</p>
              <p className="text-sm">{error}</p>
              {error.includes("not found") && (
                <Link to="/signup" className="text-blue-300 font-bold text-sm underline mt-1 inline-block hover:text-white">
                  Click here to Sign Up &rarr;
                </Link>
              )}
            </div>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-blue-100 mb-1.5">Email Address</label>
            <div className="relative">
              <i className="bi bi-envelope absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300/70"></i>
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/45 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-sm font-bold text-blue-100">Password</label>
              <Link to="/forgot-password" className="text-sm text-blue-300 font-semibold hover:text-white hover:underline">Forgot Password?</Link>
            </div>
            <div className="relative">
              <i className="bi bi-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300/70"></i>
              <input
                type="password"
                required
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-[#081b46]/80 border border-blue-400/30 rounded-xl text-white placeholder:text-blue-200/45 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="hover-lift w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition flex justify-center items-center gap-2 mt-2"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Verifying...
              </>
            ) : (
              <>
                Secure Login
                <i className="bi bi-box-arrow-in-right"></i>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-blue-400/20 pt-6">
          <p className="text-blue-200/75 text-sm">
            New to CardioCare? <Link to="/signup" className="text-blue-300 font-bold hover:text-white hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
