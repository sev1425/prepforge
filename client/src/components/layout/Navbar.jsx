import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiList, FiUser, FiLogOut, FiBook } from 'react-icons/fi';
import useAuth from '../../hooks/useAuth';

/**
 * Navbar Component
 * 
 * ARCHITECTURE EXPLANATION:
 * - This sits at the top of the app in App.jsx.
 * - It uses `useLocation()` to know which page we are currently on (to highlight the active link).
 * - It uses `useAuth()` to get the current user's name and the logout function.
 * - If the user isn't logged in, the Navbar returns `null` (hides itself).
 */
const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  // Don't show navbar on login/register pages
  if (!user) return null;

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <FiHome className="w-5 h-5" /> },
    { name: 'My Problems', path: '/problems', icon: <FiList className="w-5 h-5" /> },
    { name: 'Questions', path: '/questions', icon: <FiBook className="w-5 h-5" /> },
    { name: 'Profile', path: '/profile', icon: <FiUser className="w-5 h-5" /> },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#a64d55]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/dashboard" className="text-2xl font-bold text-[#a64d55]">
              PrepForge
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => {
              const isActive = location.pathname.startsWith(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#a64d55]'
                      : 'text-[#9a8085] hover:text-[#5c3a3f]'
                  }`}
                >
                  {link.icon}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* User Section & Logout */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:block text-sm text-[#5c3a3f]">
              Hey, <span className="font-semibold">{user.name.split(' ')[0]}</span>
            </div>

            <button
              onClick={logout}
              className="p-2 text-[#9a8085] hover:text-[#a64d55] hover:bg-[#a64d55]/10 rounded-lg transition-colors flex items-center gap-2"
              title="Logout"
            >
              <FiLogOut className="w-5 h-5" />
              <span className="md:hidden text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation (Bottom Bar) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#a64d55]/20 pb-safe">
        <div className="flex justify-around items-center h-16">
          {navLinks.map((link) => {
            const isActive = location.pathname.startsWith(link.path);
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                  isActive ? 'text-[#a64d55]' : 'text-[#9a8085]'
                }`}
              >
                {link.icon}
                <span className="text-[10px] font-medium">{link.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
