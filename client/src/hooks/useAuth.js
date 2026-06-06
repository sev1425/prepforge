import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * Custom Hook for Auth
 * 
 * WHY a custom hook?
 * Instead of writing this in every component:
 *   import { useContext } from 'react';
 *   import { AuthContext } from '../context/AuthContext';
 *   const { user, login } = useContext(AuthContext);
 * 
 * We just write this:
 *   import useAuth from '../hooks/useAuth';
 *   const { user, login } = useAuth();
 * 
 * It's cleaner, shorter, and we can add error handling if someone tries to use it outside the provider.
 */
const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

export default useAuth;
