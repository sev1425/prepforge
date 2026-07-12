import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHome, FiList, FiUser, FiLogOut, FiBook } from 'react-icons/fi';
import useAuth from '../../hooks/useAuth';

/**
 * Navbar Component
 * - Glassmorphism backdrop-blur
 * - Animated active pill using Framer Motion layoutId
 * - Gradient active indicator on mobile bar
 */
const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const navLinks = [
    { name: 'Dashboard',   path: '/dashboard', icon: <FiHome className="w-4 h-4" /> },
    { name: 'My Problems', path: '/problems',  icon: <FiList className="w-4 h-4" /> },
    { name: 'Questions',   path: '/questions', icon: <FiBook className="w-4 h-4" /> },
    { name: 'Profile',     path: '/profile',   icon: <FiUser className="w-4 h-4" /> },
  ];

  return (
    <nav className="sticky top-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2 flex-shrink-0">
            <span className="text-xl">⚔️</span>
            <span className="text-xl font-bold text-gradient">PrepForge</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname.startsWith(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className="relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                  style={{ color: isActive ? '#a64d55' : '#9a8085' }}
                >
                  {/* Active pill */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="nav-pill"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </AnimatePresence>
                  <span className="relative z-10">{link.icon}</span>
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* User + Logout */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow"
                style={{ background: 'linear-gradient(135deg, #a64d55, #8b3f47)' }}>
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm text-[#5c3a3f] font-medium">
                {user.name.split(' ')[0]}
              </span>
            </div>

            <button
              onClick={logout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[#9a8085] hover:text-[#a64d55] hover:bg-[#a64d55]/8 transition-colors text-sm font-medium"
              title="Logout"
            >
              <FiLogOut className="w-4 h-4" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 glass-nav border-t border-[#a64d55]/10 pb-safe z-50">
        <div className="flex justify-around items-center h-16 px-2">
          {navLinks.map((link) => {
            const isActive = location.pathname.startsWith(link.path);
            return (
              <Link
                key={link.name}
                to={link.path}
                className="relative flex flex-col items-center justify-center flex-1 h-full gap-1 rounded-xl mx-0.5 transition-colors"
              >
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-pill"
                    className="absolute inset-0 bg-[#a64d55]/10 rounded-xl"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10" style={{ color: isActive ? '#a64d55' : '#9a8085' }}>
                  {link.icon}
                </span>
                <span className="relative z-10 text-[10px] font-medium"
                  style={{ color: isActive ? '#a64d55' : '#9a8085' }}>
                  {link.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
