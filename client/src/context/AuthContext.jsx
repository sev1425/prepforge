import { createContext, useState, useEffect } from 'react';
import api from '../services/api';

/**
 * Auth Context
 * 
 * WHY Context API?
 * - User data (like name, email, streak) needs to be accessed EVERYWHERE (Navbar, Profile, Dashboard).
 * - Passing this data as props down 10 levels (prop drilling) is messy.
 * - Context acts as a global state wrapper. Any component can just do `const { user } = useAuth()`.
 * 
 * THE FLOW:
 * 1. App loads -> useEffect checks if there's a token in localStorage.
 * 2. If token exists -> Fetches user data from /api/auth/me (validates token).
 * 3. While fetching -> loading=true (shows a spinner, preventing flash of login screen).
 * 4. We expose login, register, and logout functions globally here.
 */

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for logged-in user on app load
  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        // We don't need to pass the token manually because our Axios interceptor does it!
        const res = await api.get('/auth/me');
        setUser(res.data.data);
      } catch (error) {
        console.error('Auth verification failed:', error);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // Register function
  const register = async (userData) => {
    const res = await api.post('/auth/register', userData);
    localStorage.setItem('token', res.data.data.token);
    setUser(res.data.data.user);
    return res.data;
  };

  // Login function
  const login = async (userData) => {
    const res = await api.post('/auth/login', userData);
    localStorage.setItem('token', res.data.data.token);
    setUser(res.data.data.user);
    return res.data;
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  // Update user state function (e.g., after updating profile)
  const updateUser = (data) => {
    setUser({ ...user, ...data });
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
