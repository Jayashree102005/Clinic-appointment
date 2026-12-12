import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsOpen(false);
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'doctor') return '/doctor-dashboard';
    return '/patient-dashboard';
  };

  const getDesktopNavClass = (path) => {
    const isActive = location.pathname === path;
    return `text-base font-medium px-4 py-2 rounded-full transition-all duration-300 whitespace-nowrap ${
      isActive
        ? 'bg-blue-500/25 text-white font-bold border border-blue-400/40 shadow-sm'
        : 'text-blue-100/85 hover:text-white hover:bg-white/10'
    }`;
  };

  const getMobileNavClass = (path) => {
    const isActive = location.pathname === path;
    return `block px-6 py-4 transition-all duration-300 text-lg ${
      isActive
        ? 'text-white bg-blue-500/20 font-bold border-l-4 border-blue-400'
        : 'text-blue-100/80 font-medium border-l-4 border-transparent hover:bg-white/10 hover:text-white'
    }`;
  };

  return (
    <nav className="bg-[#081b46]/65 backdrop-blur-md border-b border-blue-400/20 sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">

          {/* Logo Branding */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <i className="bi bi-heart-pulse-fill text-3xl text-blue-400 beat"></i> CardioCare
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-2 items-center">
            <Link to="/" className={getDesktopNavClass('/')}>Home</Link>
            <Link to="/about" className={getDesktopNavClass('/about')}>About</Link>
            <Link to="/service" className={getDesktopNavClass('/service')}>Services</Link>
            <Link to="/doctors" className={getDesktopNavClass('/doctors')}>Find Doctors</Link>
            <Link to="/contact" className={getDesktopNavClass('/contact')}>Contact</Link>

            {/* Desktop Action Buttons */}
            <div className="flex items-center space-x-3 border-l border-blue-400/25 pl-6 ml-4">
              {user ? (
                <>
                  <Link to={getDashboardLink()}>
                    <button className="text-white bg-blue-600/30 border border-blue-400/50 px-6 py-2 rounded-full hover:bg-blue-600/50 transition-colors font-bold text-base whitespace-nowrap">
                      Dashboard
                    </button>
                  </Link>
                  <button onClick={handleLogout} className="bg-rose-500/20 border border-rose-400/40 text-rose-200 px-6 py-2 rounded-full hover:bg-rose-500/30 transition-colors font-bold shadow-sm text-base whitespace-nowrap">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <button className="text-blue-100 hover:text-white px-5 py-2 font-bold transition-colors text-base whitespace-nowrap border border-blue-400/50 hover:bg-white/10 rounded-full">
                      Log In
                    </button>
                  </Link>
                  <Link to="/signup">
                    <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full hover:bg-blue-500 transition-all font-bold shadow-md hover:shadow-blue-500/30 transform hover:-translate-y-0.5 text-base whitespace-nowrap">
                      Sign Up
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile & Tablet Menu Toggle Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-blue-100 hover:text-white p-2 focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              <i className={`bi ${isOpen ? 'bi-x text-4xl' : 'bi-list text-3xl'}`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Menu Panel */}
      <div
        className={`lg:hidden absolute top-20 left-0 w-full bg-[#091d4a]/95 backdrop-blur-xl shadow-2xl transition-all duration-300 ease-in-out overflow-hidden z-40 ${
          isOpen ? 'max-h-[calc(100vh-5rem)] border-b border-blue-400/20 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col py-3 overflow-y-auto max-h-[calc(100vh-5rem)]">
          <Link to="/" className={getMobileNavClass('/')}>Home</Link>
          <Link to="/about" className={getMobileNavClass('/about')}>About</Link>
          <Link to="/service" className={getMobileNavClass('/service')}>Services</Link>
          <Link to="/doctors" className={getMobileNavClass('/doctors')}>Find Doctors</Link>
          <Link to="/contact" className={getMobileNavClass('/contact')}>Contact</Link>

          <div className="px-6 pt-6 pb-8 mt-4 border-t border-blue-400/20 flex flex-col space-y-4">
            {user ? (
              <>
                <Link to={getDashboardLink()} className="block w-full text-white bg-blue-600/30 border border-blue-400/50 text-center py-3.5 rounded-xl font-bold hover:bg-blue-600/50 transition-colors shadow-sm text-lg">
                  My Dashboard
                </Link>
                <button onClick={handleLogout} className="block w-full bg-rose-500/20 border border-rose-400/40 text-rose-200 text-center py-3.5 rounded-xl font-bold hover:bg-rose-500/30 transition-colors shadow-sm text-lg">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block w-full text-blue-100 bg-white/5 border border-blue-400/40 text-center py-3.5 rounded-xl font-bold hover:bg-white/10 transition-colors shadow-sm text-lg">
                  Log In
                </Link>
                <Link to="/signup" className="block w-full bg-blue-600 text-white text-center py-3.5 rounded-xl font-bold hover:bg-blue-500 transition-colors shadow-md text-lg">
                  Create an Account
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
