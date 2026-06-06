import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiAward, FiCalendar, FiSave } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import useAuth from "../hooks/useAuth";
import api from "../services/api";
/**
 * Profile Page
 * 
 * Allows users to view their stats and update their personal details.
 */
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
      updateUser(res.data.data); // Update global auth context
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  // Format date safely
  const joinDate = user?.createdAt 
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Recently';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#5c3a3f] mb-2">My Profile</h1>
          <p className="text-[#9a8085]">Manage your personal information and account settings.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Left Column: Stats & Info Summary */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white border border-[#a64d55]/20 rounded-xl p-6 text-center shadow-sm">
              <div className="w-24 h-24 bg-gradient-to-tr from-[#a64d55] to-[#c97a82] rounded-full mx-auto flex items-center justify-center text-3xl text-white font-bold mb-4 shadow-lg shadow-[#a64d55]/30">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-xl font-semibold text-[#5c3a3f]">{user?.name}</h2>
              <p className="text-[#9a8085] text-sm mb-6">{user?.email}</p>

              <div className="flex flex-col gap-3 pt-4 border-t border-[#a64d55]/10">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#9a8085] flex items-center gap-2">
                    <FiCalendar className="w-4 h-4" /> Joined
                  </span>
                  <span className="text-[#5c3a3f] font-medium">{joinDate}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#9a8085] flex items-center gap-2">
                    <FiAward className="w-4 h-4" /> Total Solved
                  </span>
                  <span className="text-[#a64d55] font-medium">{user?.totalSolved || 0}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Edit Form */}
          <div className="md:col-span-2">
            <div className="bg-white border border-[#a64d55]/20 rounded-xl p-6 sm:p-8 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-[#5c3a3f]">Personal Information</h3>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-sm bg-[#a64d55]/10 hover:bg-[#a64d55]/20 text-[#a64d55] px-4 py-2 rounded-lg transition-colors border border-[#a64d55]/30"
                  >
                    Edit Profile
                  </button>
                )}
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-[#5c3a3f] mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9a8085]">
                      <FiUser />
                    </div>
                    <input
                      type="text"
                      name="name"
                      disabled={!isEditing}
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg text-[#5c3a3f] disabled:opacity-60 disabled:cursor-not-allowed focus:ring-2 focus:ring-[#a64d55] focus:border-[#a64d55] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#5c3a3f] mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9a8085]">
                      <FiMail />
                    </div>
                    <input
                      type="email"
                      name="email"
                      disabled={!isEditing}
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg text-[#5c3a3f] disabled:opacity-60 disabled:cursor-not-allowed focus:ring-2 focus:ring-[#a64d55] focus:border-[#a64d55] transition-colors"
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setFormData({ name: user.name, email: user.email }); // reset
                      }}
                      className="px-6 py-3 border border-[#a64d55]/30 text-[#5c3a3f] hover:bg-[#a64d55]/5 rounded-lg transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="px-6 py-3 bg-[#a64d55] hover:bg-[#8b3f47] text-white rounded-lg flex items-center gap-2 shadow-lg shadow-[#a64d55]/20 transition-colors font-medium disabled:opacity-70"
                    >
                      {isSaving ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <FiSave />
                          <span>Save Changes</span>
                        </>
                      )}
                    </button>
                  </div>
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
