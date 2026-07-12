import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import useAuth from '../hooks/useAuth';

/* Password strength scorer */
const scorePassword = (pw) => {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 6)  score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score; // 0-5
};

const strengthLabel = ['', 'Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
const strengthColor  = ['', 'bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-blue-400', 'bg-green-500'];

const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const pwStrength = useMemo(() => scorePassword(formData.password), [formData.password]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setIsLoading(true);
    try {
      await register(formData);
      toast.success("Account created! Let's forge your skills 🔥");
      navigate('/dashboard');
    } catch (error) {
      const errMsg = error.response?.data?.details?.[0] ||
                     error.response?.data?.error ||
                     'Registration failed';
      toast.error(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #fff5f0 0%, #ffe8e0 50%, #fffaf7 100%)' }}>

      {/* Animated blobs */}
      <div className="blob absolute -top-20 -right-20 w-80 h-80 bg-[#c97a82]" />
      <div className="blob-2 absolute -bottom-20 -left-20 w-96 h-96 bg-[#a64d55]" />
      <div className="blob absolute top-1/3 right-1/4 w-52 h-52 bg-[#f5b8c0]" />

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md z-10"
      >
        <div className="glass-panel p-8">
          {/* Header */}
          <div className="text-center mb-7">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 280, damping: 20 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-lg"
              style={{ background: 'linear-gradient(135deg, #a64d55, #8b3f47)' }}
            >
              <span className="text-2xl">⚔️</span>
            </motion.div>
            <h1 className="text-3xl font-bold text-[#5c3a3f] mb-1">
              Join <span className="text-gradient">PrepForge</span>
            </h1>
            <p className="text-[#9a8085] text-sm">Start tracking your DSA progress today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-[#5c3a3f] mb-1.5">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9a8085]">
                  <FiUser className="w-4 h-4" />
                </div>
                <input
                  type="text" name="name" required
                  value={formData.name} onChange={handleChange}
                  className="input-field" placeholder="John Doe"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-[#5c3a3f] mb-1.5">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9a8085]">
                  <FiMail className="w-4 h-4" />
                </div>
                <input
                  type="email" name="email" required
                  value={formData.email} onChange={handleChange}
                  className="input-field" placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-[#5c3a3f] mb-1.5">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9a8085]">
                  <FiLock className="w-4 h-4" />
                </div>
                <input
                  type={showPw ? 'text' : 'password'} name="password" required
                  value={formData.password} onChange={handleChange}
                  className="input-field pr-11" placeholder="At least 6 characters"
                />
                <button
                  type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#9a8085] hover:text-[#a64d55] transition-colors"
                >
                  {showPw ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password strength indicator */}
              {formData.password && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-2"
                >
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div
                        key={i}
                        className={`strength-bar ${i <= pwStrength ? strengthColor[pwStrength] : 'bg-gray-200'}`}
                        style={{ height: '4px' }}
                      />
                    ))}
                  </div>
                  <p className={`text-xs font-medium ${pwStrength <= 2 ? 'text-orange-500' : pwStrength <= 3 ? 'text-yellow-600' : 'text-green-600'}`}>
                    {strengthLabel[pwStrength]}
                  </p>
                </motion.div>
              )}
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 px-4 btn-primary flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Create Account</span>
                  <FiArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </form>

          <div className="mt-6 text-center text-sm text-[#9a8085]">
            Already have an account?{' '}
            <Link to="/login" className="text-[#a64d55] hover:text-[#8b3f47] font-semibold transition-colors">
              Sign in
            </Link>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center text-xs text-[#9a8085] mt-5"
        >
          🔥 Track every problem · Build your streak · Forge your skills
        </motion.p>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
