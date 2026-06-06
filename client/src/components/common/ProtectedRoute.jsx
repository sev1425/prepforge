import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

/**
 * Protected Route Wrapper
 * 
 * ARCHITECTURE EXPLANATION:
 * - This is a "Higher Order Component" (a component that wraps other components).
 * - It intercepts the rendering of private pages (like Dashboard).
 * - If user is not logged in -> redirect to /login.
 * - If user IS logged in -> render the requested page (`children`).
 */
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // If AuthContext is still checking localStorage for a token, show a loader
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #fff5f0 0%, #fff0e8 50%, #fffaf7 100%)' }}>
        <div className="w-12 h-12 border-4 border-[#a64d55] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // If there's no user, redirect to login page.
  // We pass the intended destination in `state` so we can redirect them back after they log in!
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If user is authenticated, render the page they requested
  return children;
};

export default ProtectedRoute;
