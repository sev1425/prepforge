import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiTarget, FiAward, FiClock } from 'react-icons/fi';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import api from '../services/api';
import useAuth from '../hooks/useAuth';

/**
 * Dashboard Page
 * 
 * ARCHITECTURE EXPLANATION:
 * - We fetch 3 endpoints concurrently using Promise.all() to make it faster.
 * - We use Recharts for beautiful, responsive SVG charts.
 * - Framer Motion adds staggered entrance animations for that premium feel.
 */
const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    overview: null,
    daily: [],
    topics: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch all data at once to reduce loading time
        const [overviewRes, dailyRes, topicsRes] = await Promise.all([
          api.get('/stats/overview'),
          api.get('/stats/daily'),
          api.get('/stats/topics')
        ]);

        setStats({
          overview: overviewRes.data.data,
          daily: dailyRes.data.data,
          topics: topicsRes.data.data.slice(0, 5) // Top 5 topics
        });
      } catch (error) {
        console.error('Failed to fetch dashboard stats', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-64px)]">
        <div className="w-12 h-12 border-4 border-[#a64d55] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Fallback data if API returns empty array (new users)
  const chartData = stats.daily.length > 0 ? stats.daily : [
    { date: 'Mon', count: 0 }, { date: 'Tue', count: 0 }, { date: 'Wed', count: 0 }
  ];

  // Colors for the topic chart
  const COLORS = ['#a64d55', '#c97a82', '#9a8085', '#c97a82', '#a64d55'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="space-y-8"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-[#5c3a3f] mb-1">
              Welcome back, {user.name.split(' ')[0]} 👋
            </h1>
            <p className="text-[#9a8085]">Here's what's happening with your DSA prep today.</p>
          </div>
        </motion.div>

        {/* Top Stat Cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border border-[#a64d55]/20 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
            <div>
              <p className="text-[#9a8085] text-sm font-medium">Total Solved</p>
              <h3 className="text-3xl font-bold text-[#5c3a3f] mt-1">{stats.overview?.totalSolved || 0}</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#a64d55]/20 flex items-center justify-center text-[#a64d55]">
              <FiTarget className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white border border-[#a64d55]/20 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
            <div>
              <p className="text-[#9a8085] text-sm font-medium">Current Streak</p>
              <h3 className="text-3xl font-bold text-[#5c3a3f] mt-1 flex items-baseline gap-2">
                {stats.overview?.streak || 0} <span className="text-sm font-normal text-[#9a8085]">days</span>
              </h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#c97a82]/20 flex items-center justify-center text-[#c97a82]">
              <FiTrendingUp className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white border border-[#a64d55]/20 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
            <div>
              <p className="text-[#9a8085] text-sm font-medium">Attempted</p>
              <h3 className="text-3xl font-bold text-[#5c3a3f] mt-1">{stats.overview?.statusBreakdown?.attempted || 0}</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#a64d55]/20 flex items-center justify-center text-[#a64d55]">
              <FiClock className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white border border-[#a64d55]/20 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
            <div>
              <p className="text-[#9a8085] text-sm font-medium">Needs Revisit</p>
              <h3 className="text-3xl font-bold text-[#5c3a3f] mt-1">{stats.overview?.statusBreakdown?.revisit || 0}</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#c97a82]/20 flex items-center justify-center text-[#c97a82]">
              <FiAward className="w-6 h-6" />
            </div>
          </div>
        </motion.div>

        {/* Charts Row */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Main Activity Chart */}
          <div className="lg:col-span-2 bg-white border border-[#a64d55]/20 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-medium text-[#5c3a3f] mb-6">Activity Last 30 Days</h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a64d55" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#a64d55" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5d5d0" vertical={false} />
                  <XAxis dataKey="date" stroke="#9a8085" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9a8085" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fffaf7', border: '1px solid #a64d55', borderRadius: '0.5rem' }}
                    itemStyle={{ color: '#5c3a3f' }}
                  />
                  <Area type="monotone" dataKey="count" stroke="#a64d55" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Topics Chart */}
          <div className="bg-white border border-[#a64d55]/20 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-medium text-[#5c3a3f] mb-6">Strongest Topics</h3>
            <div className="h-72 w-full">
              {stats.topics.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.topics} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5d5d0" horizontal={true} vertical={false} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="topic" type="category" stroke="#9a8085" fontSize={12} tickLine={false} axisLine={false} width={80} />
                    <Tooltip
                      cursor={{fill: '#a64d55', opacity: 0.1}}
                      contentStyle={{ backgroundColor: '#fffaf7', border: '1px solid #a64d55', borderRadius: '0.5rem' }}
                    />
                    <Bar dataKey="total" radius={[0, 4, 4, 0]} barSize={20}>
                      {stats.topics.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-[#9a8085]">
                  <FiTarget className="w-12 h-12 mb-3 opacity-20" />
                  <p className="text-sm text-center">Solve some problems to see<br/>your topic breakdown.</p>
                </div>
              )}
            </div>
          </div>

        </motion.div>
      </motion.div>
    </div>
  );
};

export default DashboardPage;
