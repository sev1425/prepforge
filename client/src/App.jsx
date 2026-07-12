import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import useAuth from './hooks/useAuth';

// Layout and Common
import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ProblemsPage from './pages/ProblemsPage';
import ProblemDetailPage from './pages/ProblemDetailPage';
import ProfilePage from './pages/ProfilePage';
import QuestionsPage from './pages/QuestionsPage';
import SolvePage from './pages/SolvePage';

/**
 * Main App Component
 * 
 * ARCHITECTURE EXPLANATION:
 * - We wrap everything in <Router> (BrowserRouter) to enable navigation without page reloads.
 * - <Toaster /> sits at the top level to show global success/error popups anywhere.
 * - If useAuth() says we are loading (checking token), we show a global spinner.
 * - We use <Routes> to define URL paths.
 */

function App() {
  const { loading, user } = useAuth();

  // If AuthContext is still checking the token on initial load, show a spinner
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #fff5f0 0%, #fff0e8 50%, #fffaf7 100%)' }}>
        <div className="w-12 h-12 border-4 border-[#a64d55] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <Router>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#fffaf7', // light peach
            color: '#5c3a3f', // dark maroon text
            border: '1px solid #a64d55', // maroon border
          },
        }}
      />
      
      <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(135deg, #fff5f0 0%, #fff0e8 50%, #fffaf7 100%)', backgroundAttachment: 'fixed' }}>
        <Navbar />
        
        <main className="flex-grow pb-16 md:pb-0"> {/* padding bottom for mobile navbar */}
          <Routes>
            {/* Public Route: Redirect to dashboard if already logged in */}
            <Route 
              path="/" 
              element={user ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} 
            />
            
            <Route path="/login" element={
              user ? <Navigate to="/dashboard" /> : <LoginPage />
            } />
            
            <Route path="/register" element={
              user ? <Navigate to="/dashboard" /> : <RegisterPage />
            } />

            {/* Protected Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } />

            <Route path="/problems" element={
              <ProtectedRoute>
                <ProblemsPage />
              </ProtectedRoute>
            } />

            <Route path="/questions" element={
              <ProtectedRoute>
                <QuestionsPage />
              </ProtectedRoute>
            } />

            <Route path="/questions/:id/solve" element={
              <ProtectedRoute>
                <SolvePage />
              </ProtectedRoute>
            } />

            <Route path="/problems/:id" element={
              <ProtectedRoute>
                <ProblemDetailPage />
              </ProtectedRoute>
            } />

            <Route path="/profile" element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;