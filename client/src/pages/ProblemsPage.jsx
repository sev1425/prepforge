import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'

const difficultyColor = {
  Easy:   'bg-green-500/20 text-green-300 border border-green-500/20',
  Medium: 'bg-amber-500/20 text-amber-300 border border-amber-500/20',
  Hard:   'bg-red-500/20 text-red-300 border border-red-500/20',
}

const statusColor = {
  solved:    'bg-teal-500/20 text-teal-300 border border-teal-500/20',
  attempted: 'bg-blue-500/20 text-blue-300 border border-blue-500/20',
  revisit:   'bg-pink-500/20 text-pink-300 border border-pink-500/20',
  unattempted: 'bg-slate-500/20 text-slate-300 border border-slate-500/20',
}

const TOPICS = [
  'Arrays', 'Strings', 'Linked Lists', 'Trees', 'Graphs',
  'Dynamic Programming', 'Sorting', 'Searching', 'Design', 'Other',
]

function ProblemModal({ editingProblem, onClose, onSave, submitting }) {
  const [form, setForm] = useState({
    title:      editingProblem?.title      || '',
    topic:      editingProblem?.topic      || 'Arrays',
    difficulty: editingProblem?.difficulty || 'Easy',
    status:     editingProblem?.status     || 'solved',
    notes:      editingProblem?.notes      || '',
    link:       editingProblem?.link       || '',
  })

  const isEditing = !!editingProblem?._id

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) {
      toast.error('Title is required')
      return
    }
    onSave(form, isEditing ? editingProblem._id : null)
  }

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#a64d55]/20 rounded-2xl w-full max-w-md p-6 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-[#5c3a3f]">
            {isEditing ? 'Edit problem' : 'Add new problem'}
          </h2>
          <button
            onClick={onClose}
            className="text-[#9a8085] hover:text-[#5c3a3f] transition-colors text-xl leading-none"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-[#9a8085] mb-1">Title *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Two Sum"
              className="w-full bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg px-3 py-2 text-[#5c3a3f] text-sm placeholder-[#9a8085] focus:outline-none focus:border-[#a64d55] transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#9a8085] mb-1">Topic</label>
              <select
                name="topic"
                value={form.topic}
                onChange={handleChange}
                className="w-full bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg px-3 py-2 text-[#5c3a3f] text-sm focus:outline-none focus:border-[#a64d55] transition-colors"
              >
                {TOPICS.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#9a8085] mb-1">Difficulty</label>
              <select
                name="difficulty"
                value={form.difficulty}
                onChange={handleChange}
                className="w-full bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg px-3 py-2 text-[#5c3a3f] text-sm focus:outline-none focus:border-[#a64d55] transition-colors"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#9a8085] mb-1">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg px-3 py-2 text-[#5c3a3f] text-sm focus:outline-none focus:border-[#a64d55] transition-colors"
            >
              <option value="unattempted">Unattempted</option>
              <option value="solved">Solved</option>
              <option value="attempted">Attempted</option>
              <option value="revisit">Revisit</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-[#9a8085] mb-1">Problem link (optional)</label>
            <input
              name="link"
              value={form.link}
              onChange={handleChange}
              placeholder="https://leetcode.com/problems/..."
              className="w-full bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg px-3 py-2 text-[#5c3a3f] text-sm placeholder-[#9a8085] focus:outline-none focus:border-[#a64d55] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs text-[#9a8085] mb-1">Notes (optional)</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={3}
              placeholder="Your approach, key insight, time complexity..."
              className="w-full bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg px-3 py-2 text-[#5c3a3f] text-sm placeholder-[#9a8085] focus:outline-none focus:border-[#a64d55] transition-colors resize-none"
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-[#a64d55]/30 text-[#5c3a3f] hover:text-[#a64d55] hover:border-[#a64d55]/50 rounded-lg py-2 text-sm transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-[#a64d55] hover:bg-[#8b3f47] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg py-2 text-sm font-medium transition-colors"
            >
              {submitting ? 'Saving...' : isEditing ? 'Save changes' : 'Add problem'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#a64d55]/20 rounded-2xl w-full max-w-md p-6 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-[#5c3a3f]">
            {isEditing ? 'Edit problem' : 'Add new problem'}
          </h2>
          <button
            onClick={onClose}
            className="text-[#9a8085] hover:text-[#5c3a3f] transition-colors text-xl leading-none"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-[#9a8085] mb-1">Title *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Two Sum"
              className="w-full bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg px-3 py-2 text-[#5c3a3f] text-sm placeholder-[#9a8085] focus:outline-none focus:border-[#a64d55] transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#9a8085] mb-1">Topic</label>
              <select
                name="topic"
                value={form.topic}
                onChange={handleChange}
                className="w-full bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg px-3 py-2 text-[#5c3a3f] text-sm focus:outline-none focus:border-[#a64d55] transition-colors"
              >
                {TOPICS.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#9a8085] mb-1">Difficulty</label>
              <select
                name="difficulty"
                value={form.difficulty}
                onChange={handleChange}
                className="w-full bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg px-3 py-2 text-[#5c3a3f] text-sm focus:outline-none focus:border-[#a64d55] transition-colors"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#9a8085] mb-1">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg px-3 py-2 text-[#5c3a3f] text-sm focus:outline-none focus:border-[#a64d55] transition-colors"
            >
              <option value="solved">Solved</option>
              <option value="attempted">Attempted</option>
              <option value="revisit">Revisit</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-[#9a8085] mb-1">Problem link (optional)</label>
            <input
              name="link"
              value={form.link}
              onChange={handleChange}
              placeholder="https://leetcode.com/problems/..."
              className="w-full bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg px-3 py-2 text-[#5c3a3f] text-sm placeholder-[#9a8085] focus:outline-none focus:border-[#a64d55] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs text-[#9a8085] mb-1">Notes (optional)</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={3}
              placeholder="Your approach, key insight, time complexity..."
              className="w-full bg-[#fffaf7] border border-[#a64d55]/20 rounded-lg px-3 py-2 text-[#5c3a3f] text-sm placeholder-[#9a8085] focus:outline-none focus:border-[#a64d55] transition-colors resize-none"
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-[#a64d55]/30 text-[#5c3a3f] hover:text-[#a64d55] hover:border-[#a64d55]/50 rounded-lg py-2 text-sm transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-[#a64d55] hover:bg-[#8b3f47] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg py-2 text-sm font-medium transition-colors"
            >
              {submitting ? 'Saving...' : isEditing ? 'Save changes' : 'Add problem'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function ProblemsPage() {
  const navigate = useNavigate()
  const [problems, setProblems]     = useState([])
  const [loading, setLoading]       = useState(true)
  const [topicFilter, setTopicFilter]   = useState('All')
  const [diffFilter, setDiffFilter]     = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [editingProblem, setEditingProblem] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  const isModalOpen = editingProblem !== null

  const fetchProblems = async () => {
    try {
      setLoading(true)
      const res = await api.get('/problems')
      console.log('API Response:', res.data) // Debug log
      setProblems(res.data.data)
    } catch (err) {
      console.error('Fetch error:', err) // Debug log
      toast.error('Failed to load problems')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProblems()
  }, [])

  const handleSave = async (formData, id) => {
    try {
      setSubmitting(true)
      if (id) {
        const res = await api.put(`/problems/${id}`, formData)
        setProblems(prev => prev.map(p => p._id === id ? res.data.data : p))
        toast.success('Problem updated')
      } else {
        const res = await api.post('/problems', formData)
        setProblems(prev => [res.data.data, ...prev])
        toast.success('Problem added!')
      }
      setEditingProblem(null)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this problem? This cannot be undone.')) return
    try {
      setDeletingId(id)
      await api.delete(`/problems/${id}`)
      setProblems(prev => prev.filter(p => p._id !== id))
      toast.success('Problem deleted')
    } catch (err) {
      toast.error('Failed to delete')
    } finally {
      setDeletingId(null)
    }
  }

  const filtered = problems.filter(p => {
    if (topicFilter  !== 'All' && p.topic      !== topicFilter)  return false
    if (diffFilter   !== 'All' && p.difficulty !== diffFilter)   return false
    if (statusFilter !== 'All' && p.status     !== statusFilter) return false
    return true
  })

  return (
    <div className="min-h-screen p-4 sm:p-6 max-w-6xl mx-auto">

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#5c3a3f]">My Problems</h1>
          <p className="text-[#9a8085] text-sm mt-1">
            {problems.length} total &middot; {problems.filter(p => p.status === 'solved').length} solved
          </p>
        </div>
        <button
          onClick={() => setEditingProblem({})}
          className="bg-[#a64d55] hover:bg-[#8b3f47] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          + Add new
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-5">
        <select
          value={topicFilter}
          onChange={e => setTopicFilter(e.target.value)}
          className="bg-white border border-[#a64d55]/20 text-[#5c3a3f] text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#a64d55]"
        >
          <option value="All">All topics</option>
          {TOPICS.map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select
          value={diffFilter}
          onChange={e => setDiffFilter(e.target.value)}
          className="bg-white border border-[#a64d55]/20 text-[#5c3a3f] text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#a64d55]"
        >
          <option value="All">All difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="bg-white border border-[#a64d55]/20 text-[#5c3a3f] text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#a64d55]"
        >
          <option value="All">All statuses</option>
          <option value="unattempted">Unattempted</option>
          <option value="solved">Solved</option>
          <option value="attempted">Attempted</option>
          <option value="revisit">Revisit</option>
        </select>

        <span className="text-[#9a8085] text-sm self-center ml-auto">
          {filtered.length} result{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {loading ? (
        <div className="flex justify-center py-24">
          <div className="w-8 h-8 border-4 border-[#a64d55] border-t-transparent rounded-full animate-spin" />
        </div>

      ) : filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-[#9a8085] text-lg">
            {problems.length === 0 ? 'No problems yet.' : 'No results match your filters.'}
          </p>
          {problems.length === 0 && (
            <p className="text-[#9a8085] text-sm mt-2">
              Click &quot;+ Add new&quot; to log your first problem.
            </p>
          )}
        </div>

      ) : (
        <div className="rounded-xl overflow-hidden border border-[#a64d55]/20 bg-white shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#a64d55]/5 border-b border-[#a64d55]/20">
              <tr>
                <th className="px-4 py-3 text-[#5c3a3f] font-medium">Title</th>
                <th className="px-4 py-3 text-[#5c3a3f] font-medium hidden sm:table-cell">Topic</th>
                <th className="px-4 py-3 text-[#5c3a3f] font-medium">Difficulty</th>
                <th className="px-4 py-3 text-[#5c3a3f] font-medium">Status</th>
                <th className="px-4 py-3 text-[#5c3a3f] font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#a64d55]/10">
              {filtered.map(problem => (
                <tr
                  key={problem._id}
                  className="bg-white hover:bg-[#a64d55]/5 transition-colors"
                >
                  <td className="px-4 py-3">
                    <button
                      onClick={() => navigate(`/problems/${problem._id}`)}
                      className="text-[#a64d55] hover:text-[#8b3f47] font-medium transition-colors"
                    >
                      {problem.title}
                    </button>
                    {problem.link && (
                      <a
                        href={problem.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-[#a64d55]/80 hover:text-[#a64d55] transition-colors block mt-1"
                      >
                        View problem
                      </a>
                    )}
                  </td>
                  <td className="px-4 py-3 text-[#5c3a3f] hidden sm:table-cell">
                    {problem.topic}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColor[problem.difficulty]}`}>
                      {problem.difficulty}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor[problem.status]}`}>
                      {problem.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setEditingProblem(problem)}
                        className="text-[#9a8085] hover:text-[#a64d55] transition-colors text-xs font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(problem._id)}
                        disabled={deletingId === problem._id}
                        className="text-[#9a8085] hover:text-red-600 transition-colors text-xs font-medium disabled:opacity-40"
                      >
                        {deletingId === problem._id ? '...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isModalOpen && (
        <ProblemModal
          editingProblem={editingProblem}
          onClose={() => setEditingProblem(null)}
          onSave={handleSave}
          submitting={submitting}
        />
      )}

    </div>
  )
}