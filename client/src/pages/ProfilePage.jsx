import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiAward, FiCalendar, FiSave, FiEdit2 } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import useAuth from '../hooks/useAuth';
import api from '../services/api';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await api.put('/auth/profile', formData);
      updateUser(res.data.data);
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Recently';

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24 md:pb-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#5c3a3f] mb-1">My Profile</h1>
          <p className="text-[#9a8085]">Manage your personal information and account settings.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Left Column – Avatar & Stats */}
          <div className="md:col-span-1 space-y-5">
            {/* Avatar Card */}
            <div className="glass-panel p-6 text-center">
              {/* Avatar with gradient ring */}
              <div className="relative inline-block mb-4">
                <div className="w-28 h-28 rounded-full p-1"
                  style={{ background: 'linear-gradient(135deg, #a64d55, #c97a82, #8b3f47)' }}>
                  <div className="w-full h-full rounded-full flex items-center justify-center text-3xl font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #a64d55, #8b3f47)' }}>
                    {initials}
                  </div>
                </div>
                {/* Online dot */}
                <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white shadow" />
              </div>

              <h2 className="text-xl font-bold text-[#5c3a3f] mb-0.5">{user?.name}</h2>
              <p className="text-[#9a8085] text-sm mb-6">{user?.email}</p>

              {/* Mini stats */}
              <div className="space-y-3 pt-4 border-t border-[#a64d55]/10">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#9a8085] flex items-center gap-2">
                    <FiCalendar className="w-4 h-4" /> Joined
                  </span>
                  <span className="text-[#5c3a3f] font-semibold">{joinDate}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#9a8085] flex items-center gap-2">
                    <FiAward className="w-4 h-4" /> Problems Solved
                  </span>
                  <span className="text-[#a64d55] font-bold text-base">{user?.totalSolved || 0}</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-[#9a8085] mb-1">
                  <span>Progress</span>
                  <span>{Math.min(Math.round(((user?.totalSolved || 0) / 150) * 100), 100)}%</span>
                </div>
                <div className="h-2 bg-[#f0e8e5] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, #a64d55, #c97a82)' }}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(((user?.totalSolved || 0) / 150) * 100, 100)}%` }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                  />
                </div>
                <p className="text-[10px] text-[#9a8085] mt-1">Goal: 150 problems</p>
              </div>
            </div>
          </div>

          {/* Right Column – Edit Form */}
          <div className="md:col-span-2">
            <div className="glass-panel p-6 sm:p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-[#5c3a3f]">Personal Information</h3>
                {!isEditing && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 text-sm bg-[#a64d55]/10 hover:bg-[#a64d55]/20 text-[#a64d55] px-4 py-2 rounded-lg transition-colors border border-[#a64d55]/25 font-medium"
                  >
                    <FiEdit2 className="w-3.5 h-3.5" /> Edit Profile
                  </motion.button>
                )}
              </div>

              <form onSubmit={handleSave} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#5c3a3f] mb-2">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9a8085]">
                      <FiUser className="w-4 h-4" />
                    </div>
                    <input
                      type="text" name="name"
                      disabled={!isEditing}
                      value={formData.name}
                      onChange={handleChange}
                      className="input-field disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#5c3a3f] mb-2">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9a8085]">
                      <FiMail className="w-4 h-4" />
                    </div>
                    <input
                      type="email" name="email"
                      disabled={!isEditing}
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                </div>

                {isEditing && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-4 pt-2"
                  >
                    <button
                      type="button"
                      onClick={() => { setIsEditing(false); setFormData({ name: user.name, email: user.email }); }}
                      className="px-6 py-3 border border-[#a64d55]/30 text-[#5c3a3f] hover:bg-[#a64d55]/5 rounded-xl transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <motion.button
                      type="submit"
                      disabled={isSaving}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-6 py-3 btn-primary flex items-center gap-2 disabled:opacity-70"
                    >
                      {isSaving ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <><FiSave className="w-4 h-4" /><span>Save Changes</span></>
                      )}
                    </motion.button>
                  </motion.div>
                )}
              </form>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;
