import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'
import api from '../services/api'

const TOPICS = [
  'All', 'Arrays', 'Strings', 'LinkedList', 'Stack', 'Queue', 'Trees', 'Graphs',
  'Dynamic Programming', 'Greedy', 'Backtracking', 'Binary Search',
  'Sorting', 'Hashing', 'Heap', 'Math', 'Bit Manipulation',
  'Two Pointers', 'Sliding Window', 'Recursion', 'Other',
]

const diffStyle = {
  Easy:   'text-green-500',
  Medium: 'text-yellow-500',
  Hard:   'text-red-500',
}

const statusStyle = {
  solved:      { dot: 'bg-green-500',  label: 'Solved',      text: 'text-green-600' },
  attempted:   { dot: 'bg-blue-500',   label: 'Attempted',   text: 'text-blue-600' },
  revisit:     { dot: 'bg-orange-500', label: 'Revisit',     text: 'text-orange-600' },
  unattempted: { dot: 'bg-gray-300',   label: 'Todo',        text: 'text-gray-400' },
}

function AddModal({ onClose, onSave, submitting }) {
  const [form, setForm] = useState({
    title: '', topic: 'Arrays', difficulty: 'Easy',
    status: 'unattempted', notes: '', link: '',
  })

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    if (!form.title.trim()) { toast.error('Title is required'); return }
    onSave(form, null)
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl" 
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-[#3d2427]">Add Problem</h2>
          <button onClick={onClose} className="text-[#9a8085] hover:text-[#3d2427] text-xl">×</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-[#9a8085] block mb-1">Title *</label>
            <input name="title" value={form.title} onChange={handleChange}
              placeholder="e.g. Two Sum"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#3d2427] focus:outline-none focus:border-[#a64d55]" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-[#9a8085] block mb-1">Topic</label>
              <select name="topic" value={form.topic} onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#3d2427] focus:outline-none focus:border-[#a64d55]">
                {TOPICS.filter(t => t !== 'All').map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-[#9a8085] block mb-1">Difficulty</label>
              <select name="difficulty" value={form.difficulty} onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#3d2427] focus:outline-none focus:border-[#a64d55]">
                <option>Easy</option><option>Medium</option><option>Hard</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-[#9a8085] block mb-1">Status</label>
            <select name="status" value={form.status} onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#3d2427] focus:outline-none focus:border-[#a64d55]">
              <option value="unattempted">Todo</option>
              <option value="attempted">Attempted</option>
              <option value="solved">Solved</option>
              <option value="revisit">Revisit</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-[#9a8085] block mb-1">LeetCode Link</label>
            <input name="link" value={form.link} onChange={handleChange}
              placeholder="https://leetcode.com/problems/..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#3d2427] focus:outline-none focus:border-[#a64d55]" />
          </div>
          <div>
            <label className="text-xs text-[#9a8085] block mb-1">Notes</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} rows={2}
              placeholder="Key insight, approach..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#3d2427] focus:outline-none focus:border-[#a64d55] resize-none" />
          </div>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose}
              className="flex-1 border border-gray-200 text-[#9a8085] rounded-lg py-2 text-sm hover:border-[#a64d55]/40 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={submitting}
              className="flex-1 bg-[#a64d55] hover:bg-[#8b3f47] text-white rounded-lg py-2 text-sm font-medium disabled:opacity-50 transition-colors">
              {submitting ? 'Adding...' : 'Add Problem'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

function EditModal({ problem, onClose, onSave, submitting }) {
  const [form, setForm] = useState({
    title: problem.title, topic: problem.topic, difficulty: problem.difficulty,
    status: problem.status, notes: problem.notes || '', link: problem.link || '',
  })
  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))
  const handleSubmit = e => { e.preventDefault(); onSave(form, problem._id) }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl" 
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-[#3d2427]">Edit Problem</h2>
          <button onClick={onClose} className="text-[#9a8085] hover:text-[#3d2427] text-xl">×</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-[#9a8085] block mb-1">Title</label>
            <input name="title" value={form.title} onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#3d2427] focus:outline-none focus:border-[#a64d55]" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-[#9a8085] block mb-1">Topic</label>
              <select name="topic" value={form.topic} onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#3d2427] focus:outline-none focus:border-[#a64d55]">
                {TOPICS.filter(t => t !== 'All').map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-[#9a8085] block mb-1">Difficulty</label>
              <select name="difficulty" value={form.difficulty} onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#3d2427] focus:outline-none focus:border-[#a64d55]">
                <option>Easy</option><option>Medium</option><option>Hard</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-[#9a8085] block mb-1">Status</label>
            <select name="status" value={form.status} onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#3d2427] focus:outline-none focus:border-[#a64d55]">
              <option value="unattempted">Todo</option>
              <option value="attempted">Attempted</option>
              <option value="solved">Solved</option>
              <option value="revisit">Revisit</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-[#9a8085] block mb-1">LeetCode Link</label>
            <input name="link" value={form.link} onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#3d2427] focus:outline-none focus:border-[#a64d55]" />
          </div>
          <div>
            <label className="text-xs text-[#9a8085] block mb-1">Notes</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} rows={2}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#3d2427] focus:outline-none focus:border-[#a64d55] resize-none" />
          </div>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose}
              className="flex-1 border border-gray-200 text-[#9a8085] rounded-lg py-2 text-sm hover:border-[#a64d55]/40 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={submitting}
              className="flex-1 bg-[#a64d55] hover:bg-[#8b3f47] text-white rounded-lg py-2 text-sm font-medium disabled:opacity-50 transition-colors">
              {submitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

export default function ProblemsPage() {
  const navigate = useNavigate()
  const [problems, setProblems]         = useState([])
  const [loading, setLoading]           = useState(true)
  const [search, setSearch]             = useState('')
  const [topicFilter, setTopicFilter]   = useState('All')
  const [diffFilter, setDiffFilter]     = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [showAdd, setShowAdd]           = useState(false)
  const [editProblem, setEditProblem]   = useState(null)
  const [submitting, setSubmitting]     = useState(false)
  const [deletingId, setDeletingId]     = useState(null)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProblems()
  }, [])

  const fetchProblems = async () => {
    try {
      setLoading(true)
      const res = await api.get('/problems')
      setProblems(res.data.data)
    } catch {
      toast.error('Failed to load problems')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (formData, id) => {
    try {
      setSubmitting(true)
      if (id) {
        const res = await api.put(`/problems/${id}`, formData)
        setProblems(prev => prev.map(p => p._id === id ? res.data.data : p))
        toast.success('Updated!')
        setEditProblem(null)
      } else {
        const res = await api.post('/problems', formData)
        setProblems(prev => [res.data.data, ...prev])
        toast.success('Problem added!')
        setShowAdd(false)
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    // Replace window.confirm with a styled toast confirmation
    const confirmed = await new Promise(resolve => {
      toast(
        (t) => (
          <span className="flex flex-col gap-2">
            <span className="font-medium text-[#3d2427]">Delete this problem?</span>
            <div className="flex gap-2">
              <button
                onClick={() => { toast.dismiss(t.id); resolve(true); }}
                className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => { toast.dismiss(t.id); resolve(false); }}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </span>
        ),
        { duration: 10000, style: { background: '#fff', border: '1px solid #f3b8b8' } }
      );
    });
    if (!confirmed) return;
    try {
      setDeletingId(id)
      await api.delete(`/problems/${id}`)
      setProblems(prev => prev.filter(p => p._id !== id))
      toast.success('Deleted')
    } catch {
      toast.error('Failed to delete')
    } finally {
      setDeletingId(null)
    }
  }

  const solved = problems.filter(p => p.status === 'solved').length
  const attempted = problems.filter(p => p.status === 'attempted').length

  const filtered = problems.filter(p => {
    if (topicFilter  !== 'All' && p.topic      !== topicFilter)  return false
    if (diffFilter   !== 'All' && p.difficulty !== diffFilter)   return false
    if (statusFilter !== 'All' && p.status     !== statusFilter) return false
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div className="min-h-screen bg-[#f8f3f0]">
      {/* Header */}
      <div className="max-w-5xl mx-auto px-4 pt-6 pb-2">
        {/* Title row */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-[#3d2427]">My Problems</h1>
            <div className="flex gap-3 mt-1">
              <span className="text-xs text-[#9a8085]">{problems.length} total</span>
              <span className="text-xs text-green-600 font-medium">{solved} solved</span>
              <span className="text-xs text-blue-600 font-medium">{attempted} attempted</span>
            </div>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-1.5 bg-[#a64d55] hover:bg-[#8b3f47] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <span className="text-lg leading-none">+</span> Add Problem
          </button>
        </div>

        {/* Stats strip */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-4 gap-3 mb-4"
        >
          {[
            { label: 'Todo',      count: problems.filter(p => p.status === 'unattempted').length, color: 'text-gray-400' },
            { label: 'Attempted', count: attempted, color: 'text-blue-500' },
            { label: 'Solved',    count: solved,    color: 'text-green-500' },
            { label: 'Revisit',   count: problems.filter(p => p.status === 'revisit').length,    color: 'text-orange-500' },
          ].map((s, i) => (
            <motion.div 
              key={s.label}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              whileHover={{ y: -2 }}
              className="bg-white rounded-xl px-3 py-2.5 border border-gray-100 text-center shadow-sm cursor-default"
            >
              <p className={`text-xl font-bold ${s.color}`}>{s.count}</p>
              <p className="text-[10px] text-[#9a8085] mt-0.5">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Search */}
        <div className="relative mb-3">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9a8085]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search my problems..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-[#3d2427] placeholder-[#9a8085] focus:outline-none focus:border-[#a64d55]/60"
          />
        </div>

        {/* Filters row */}
        <div className="flex gap-2 flex-wrap mb-4">
          {/* Difficulty */}
          {['All', 'Easy', 'Medium', 'Hard'].map(d => (
            <button key={d} onClick={() => setDiffFilter(d)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                diffFilter === d
                  ? d === 'All' ? 'bg-[#3d2427] text-white'
                  : d === 'Easy' ? 'bg-green-500 text-white'
                  : d === 'Medium' ? 'bg-yellow-500 text-white'
                  : 'bg-red-500 text-white'
                  : 'bg-white border border-gray-200 text-[#5c3a3f] hover:border-[#a64d55]/40'
              }`}>
              {d}
            </button>
          ))}
          <div className="w-px bg-gray-200 self-stretch" />
          {/* Status */}
          {[
            { val: 'All', label: 'All Status' },
            { val: 'unattempted', label: 'Todo' },
            { val: 'attempted', label: 'Attempted' },
            { val: 'solved', label: 'Solved' },
            { val: 'revisit', label: 'Revisit' },
          ].map(s => (
            <button key={s.val} onClick={() => setStatusFilter(s.val)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                statusFilter === s.val
                  ? 'bg-[#a64d55] text-white'
                  : 'bg-white border border-gray-200 text-[#5c3a3f] hover:border-[#a64d55]/40'
              }`}>
              {s.label}
            </button>
          ))}
        </div>

        {/* Topic chips */}
        <div className="flex gap-2 flex-wrap mb-4">
          {TOPICS.map(t => (
            <button key={t} onClick={() => setTopicFilter(t)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                topicFilter === t
                  ? 'bg-[#a64d55] text-white'
                  : 'bg-white border border-gray-200 text-[#5c3a3f] hover:border-[#a64d55]/40'
              }`}>
              {t}
            </button>
          ))}
        </div>

        <p className="text-xs text-[#9a8085] mb-3">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</p>
      </div>

      {/* Problem List */}
      <div className="max-w-5xl mx-auto px-4 pb-24">
        {loading ? (
          <div className="flex justify-center py-24">
            <div className="w-7 h-7 border-4 border-[#a64d55] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-[#9a8085]">
              {problems.length === 0 ? 'No problems yet. Click "+ Add Problem" to get started.' : 'No results match your filters.'}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-[36px_1fr_90px_90px_80px_90px] gap-2 px-4 py-2.5 border-b border-gray-100 bg-gray-50 text-xs font-medium text-[#9a8085]">
              <span>#</span>
              <span>Title</span>
              <span>Topic</span>
              <span>Difficulty</span>
              <span>Status</span>
              <span className="text-right">Actions</span>
            </div>

            <AnimatePresence>
              {filtered.map((p, idx) => {
                const s = statusStyle[p.status] || statusStyle.unattempted
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    key={p._id}
                    className={`grid grid-cols-[36px_1fr_90px_90px_80px_90px] gap-2 px-4 py-3.5 items-center border-b border-gray-50 hover:bg-[#fdf6f4] transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}
                  >
                    {/* # */}
                    <span className="text-xs text-[#9a8085] font-mono">{idx + 1}</span>

                    {/* Title */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${s.dot}`} />
                        <button
                          onClick={() => navigate(`/problems/${p._id}`)}
                          className="text-sm font-medium text-[#3d2427] hover:text-[#a64d55] transition-colors truncate text-left"
                        >
                          {p.title}
                        </button>
                      </div>
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noreferrer"
                          className="text-[10px] text-[#a64d55]/60 hover:text-[#a64d55] ml-3.5 transition-colors">
                          LeetCode ↗
                        </a>
                      )}
                    </div>

                    {/* Topic */}
                    <span className="text-[11px] text-[#5c3a3f] truncate">{p.topic}</span>

                    {/* Difficulty */}
                    <span className={`text-xs font-semibold ${diffStyle[p.difficulty]}`}>
                      {p.difficulty}
                    </span>

                    {/* Status */}
                    <span className={`text-xs font-medium ${s.text}`}>{s.label}</span>

                    {/* Actions */}
                    <div className="flex items-center gap-2 justify-end">
                      <button
                        onClick={() => setEditProblem(p)}
                        className="text-[#9a8085] hover:text-[#a64d55] text-xs font-medium transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p._id)}
                        disabled={deletingId === p._id}
                        className="text-[#9a8085] hover:text-red-500 text-xs font-medium transition-colors disabled:opacity-40"
                      >
                        {deletingId === p._id ? '...' : 'Del'}
                      </button>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {showAdd && (
        <AddModal onClose={() => setShowAdd(false)} onSave={handleSave} submitting={submitting} />
      )}
      {editProblem && (
        <EditModal problem={editProblem} onClose={() => setEditProblem(null)} onSave={handleSave} submitting={submitting} />
      )}
    </div>
  )
}