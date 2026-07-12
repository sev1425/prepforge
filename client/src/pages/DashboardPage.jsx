import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiTrendingUp, FiTarget, FiAward, FiClock, FiZap } from 'react-icons/fi';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import api from '../services/api';
import useAuth from '../hooks/useAuth';

/* Animated counter hook */
function useCountUp(target, duration = 800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!target) { setCount(0); return; }
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

/* Progress ring component */
function ProgressRing({ solved, total, size = 120 }) {
  const radius = (size - 16) / 2;
  const circ = 2 * Math.PI * radius;
  const pct = total > 0 ? Math.min(solved / total, 1) : 0;
  const offset = circ * (1 - pct);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Track */}
        <circle cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="#e5d5d0" strokeWidth={8} />
        {/* Progress */}
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="url(#ring-grad)" strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
        />
        <defs>
          <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a64d55" />
            <stop offset="100%" stopColor="#c97a82" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <p className="text-2xl font-bold text-[#5c3a3f]">{Math.round(pct * 100)}%</p>
        <p className="text-[10px] text-[#9a8085] font-medium">Solved</p>
      </div>
    </div>
  );
}

/* Stat card */
function StatCard({ label, value, icon, color, delay = 0 }) {
  const animated = useCountUp(value, 700);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="stat-card flex items-center justify-between"
    >
      <div>
        <p className="text-[#9a8085] text-sm font-medium mb-1">{label}</p>
        <p className="text-3xl font-bold text-[#5c3a3f] counter-pop">{animated}</p>
      </div>
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${color}18` }}>
        <span style={{ color }}>{icon}</span>
      </div>
    </motion.div>
  );
}

/* ─── Main Dashboard ─────────────────────────────────────── */
const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ overview: null, daily: [], topics: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [overviewRes, dailyRes, topicsRes] = await Promise.all([
          api.get('/stats/overview'),
          api.get('/stats/daily'),
          api.get('/stats/topics'),
        ]);
        setStats({
          overview: overviewRes.data.data,
          daily:    dailyRes.data.data,
          topics:   topicsRes.data.data.slice(0, 5),
        });
      } catch (err) {
        console.error('Failed to fetch dashboard stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-64px)]">
        <div className="w-12 h-12 border-4 border-[#a64d55] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isNewUser = !stats.overview?.totalSolved;
  const chartData = stats.daily.length > 0 ? stats.daily :
    [{ date: 'Mon', count: 0 }, { date: 'Tue', count: 0 }, { date: 'Wed', count: 0 }];
  const COLORS = ['#a64d55', '#c97a82', '#9a8085', '#c97a82', '#a64d55'];

  const totalSolved   = stats.overview?.totalSolved || 0;
  const streak        = stats.overview?.streak || 0;
  const attempted     = stats.overview?.statusBreakdown?.attempted || 0;
  const revisit       = stats.overview?.statusBreakdown?.revisit || 0;
  const totalProblems = (stats.overview?.statusBreakdown?.total) || totalSolved + attempted + revisit;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold text-[#5c3a3f] mb-1">
          Welcome back, {user.name.split(' ')[0]} 👋
        </h1>
        <p className="text-[#9a8085]">Here's your DSA prep at a glance.</p>
      </motion.div>

      {/* ── NEW USER EMPTY STATE ─────────────────────────── */}
      {isNewUser ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-panel p-10 text-center mb-8"
        >
          <div className="text-6xl mb-4">🔥</div>
          <h2 className="text-2xl font-bold text-[#5c3a3f] mb-2">Your journey starts here!</h2>
          <p className="text-[#9a8085] mb-8 max-w-md mx-auto">
            You haven't solved any problems yet. Start tracking your progress and build an unstoppable streak.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/questions"
              className="btn-primary px-8 py-3 inline-flex items-center justify-center gap-2 rounded-xl font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #a64d55, #8b3f47)', boxShadow: '0 4px 14px rgba(166,77,85,0.35)' }}>
              <FiZap className="w-4 h-4" /> Browse Questions
            </Link>
            <Link to="/problems"
              className="btn-outline px-8 py-3 inline-flex items-center justify-center gap-2 rounded-xl font-semibold">
              <FiTarget className="w-4 h-4" /> Add My Problems
            </Link>
          </div>
        </motion.div>
      ) : null}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Solved"    value={totalSolved} icon={<FiTarget className="w-5 h-5" />}    color="#a64d55" delay={0}    />
        <StatCard label="Current Streak"  value={streak}      icon={<span className="streak-flame text-lg">🔥</span>} color="#c97a82" delay={0.05} />
        <StatCard label="Attempted"       value={attempted}   icon={<FiClock className="w-5 h-5" />}     color="#5c8aa6" delay={0.1}  />
        <StatCard label="Needs Revisit"   value={revisit}     icon={<FiAward className="w-5 h-5" />}     color="#c97a82" delay={0.15} />
      </div>

      {/* Charts + Progress Ring */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

        {/* Activity Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-panel p-6"
        >
          <h3 className="text-lg font-semibold text-[#5c3a3f] mb-6 flex items-center gap-2">
            <FiTrendingUp className="text-[#a64d55]" /> Activity – Last 30 Days
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#a64d55" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#a64d55" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5d5d0" vertical={false} />
                <XAxis dataKey="date" stroke="#9a8085" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#9a8085" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fffaf7', border: '1px solid #a64d55', borderRadius: '0.75rem', fontSize: 12 }}
                  itemStyle={{ color: '#5c3a3f' }}
                />
                <Area type="monotone" dataKey="count" stroke="#a64d55" strokeWidth={3}
                  fillOpacity={1} fill="url(#colorCount)" dot={false}
                  activeDot={{ r: 5, fill: '#a64d55' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Progress Ring + Topics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-panel p-6 flex flex-col items-center"
        >
          <h3 className="text-lg font-semibold text-[#5c3a3f] mb-4 self-start">Progress Ring</h3>
          <ProgressRing solved={totalSolved} total={totalProblems || 1} size={140} />
          <div className="mt-4 w-full text-center">
            <p className="text-sm text-[#9a8085]">
              <span className="font-bold text-[#a64d55]">{totalSolved}</span> of{' '}
              <span className="font-bold text-[#5c3a3f]">{totalProblems}</span> solved
            </p>
          </div>
        </motion.div>
      </div>

      {/* Topics Chart */}
      {stats.topics.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-6"
        >
          <h3 className="text-lg font-semibold text-[#5c3a3f] mb-6">Strongest Topics</h3>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.topics} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5d5d0" horizontal={true} vertical={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="topic" type="category" stroke="#9a8085" fontSize={12}
                  tickLine={false} axisLine={false} width={100} />
                <Tooltip
                  cursor={{ fill: '#a64d55', opacity: 0.06 }}
                  contentStyle={{ backgroundColor: '#fffaf7', border: '1px solid #a64d55', borderRadius: '0.75rem', fontSize: 12 }}
                />
                <Bar dataKey="total" radius={[0, 6, 6, 0]} barSize={18}>
                  {stats.topics.map((_, i) => (
                    <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default DashboardPage;
