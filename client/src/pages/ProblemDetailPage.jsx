import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'

const difficultyColor = {
  Easy:   'bg-green-100 text-green-800 border border-green-300',
  Medium: 'bg-amber-100 text-amber-800 border border-amber-300',
  Hard:   'bg-red-100 text-red-800 border border-red-300',
}

const statusColor = {
  solved:    'bg-teal-100 text-teal-800 border border-teal-300',
  attempted: 'bg-blue-100 text-blue-800 border border-blue-300',
  revisit:   'bg-pink-100 text-pink-800 border border-pink-300',
}

export default function ProblemDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [problem, setProblem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const TOPICS = [
    'Arrays', 'Strings', 'Linked Lists', 'Trees', 'Graphs',
    'Dynamic Programming', 'Sorting', 'Searching', 'Design', 'Other',
  ]

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        setLoading(true)
        const res = await api.get(`/problems/${id}`)
        setProblem(res.data.data)
        setForm(res.data.data)
      } catch (err) {
        toast.error('Failed to load problem')
        navigate('/problems')
      } finally {
        setLoading(false)
      }
    }
    fetchProblem()
  }, [id, navigate])

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      setSaving(true)
      const res = await api.put(`/problems/${id}`, form)
      setProblem(res.data.data)
      setForm(res.data.data)
      setIsEditing(false)
      toast.success('Problem updated')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    const confirmed = await new Promise(resolve => {
      toast(
        (t) => (
          <span className="flex flex-col gap-2">
            <span className="font-medium text-[#3d2427]">Delete this problem? This cannot be undone.</span>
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
      setDeleting(true)
      await api.delete(`/problems/${id}`)
      toast.success('Problem deleted')
      navigate('/problems')
    } catch (err) {
      toast.error('Failed to delete')
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#a64d55] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!problem) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Problem not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/problems')}
          className="text-[#a64d55] hover:text-[#8b3f47] font-medium mb-4 transition-colors"
        >
          ← Back to Problems
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#5c3a3f] mb-2">{problem.title}</h1>
            <div className="flex flex-wrap gap-3 items-center">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColor[problem.difficulty]}`}>
                {problem.difficulty}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor[problem.status]}`}>
                {problem.status}
              </span>
              <span className="text-[#9a8085] text-sm">Topic: {problem.topic}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Two Column Layout */}
      {!isEditing ? (
        // View Mode
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side - Problem Details */}
          <div className="lg:col-span-2 space-y-4">
            {/* Description */}
            <div className="bg-white border border-[#a64d55]/20 rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-[#5c3a3f] mb-3">Description</h2>
              <p className="text-[#5c3a3f] leading-relaxed whitespace-pre-wrap">
                {problem.notes || 'No description provided'}
              </p>
            </div>

            {/* External Link */}
            {problem.link && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="font-medium text-blue-900 mb-2">External Resource</h3>
                <a
                  href={problem.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:text-blue-800 break-all underline"
                >
                  {problem.link}
                </a>
              </div>
            )}
          </div>

          {/* Right Side - Meta Information */}
          <div className="space-y-4">
            {/* Info Card */}
            <div className="bg-white border border-[#a64d55]/20 rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-[#5c3a3f] mb-4">Details</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-[#9a8085] mb-1">Difficulty</p>
                  <p className="text-lg font-bold text-[#a64d55]">{problem.difficulty}</p>
                </div>
                <div>
                  <p className="text-sm text-[#9a8085] mb-1">Topic</p>
                  <p className="text-lg font-bold text-[#5c3a3f]">{problem.topic}</p>
                </div>
                <div>
                  <p className="text-sm text-[#9a8085] mb-1">Status</p>
                  <p className="text-lg font-bold text-[#a64d55] capitalize">{problem.status}</p>
                </div>
                {problem.solvedDate && (
                  <div>
                    <p className="text-sm text-[#9a8085] mb-1">Date Logged</p>
                    <p className="text-lg font-bold text-[#5c3a3f]">
                      {new Date(problem.solvedDate).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <button
                onClick={() => setIsEditing(true)}
                className="w-full bg-[#a64d55] hover:bg-[#8b3f47] text-white font-medium py-2 rounded-lg transition-colors"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="w-full border border-red-300 text-red-600 hover:bg-red-50 font-medium py-2 rounded-lg transition-colors disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
              <button
                onClick={() => navigate('/problems')}
                className="w-full border border-[#a64d55] text-[#a64d55] hover:bg-[#a64d55]/10 font-medium py-2 rounded-lg transition-colors"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Edit Mode
        <div className="max-w-2xl">
          <form onSubmit={handleSave} className="space-y-6 bg-white border border-[#a64d55]/20 rounded-xl p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-[#5c3a3f]">Edit Problem</h2>

            <div>
              <label className="block text-sm font-medium text-[#5c3a3f] mb-2">Title *</label>
              <input
                name="title"
                value={form.title || ''}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-[#5c3a3f] focus:outline-none focus:ring-2 focus:ring-[#a64d55]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#5c3a3f] mb-2">Topic</label>
                <select
                  name="topic"
                  value={form.topic || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-[#5c3a3f] focus:outline-none focus:ring-2 focus:ring-[#a64d55]"
                >
                  {TOPICS.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5c3a3f] mb-2">Difficulty</label>
                <select
                  name="difficulty"
                  value={form.difficulty || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-[#5c3a3f] focus:outline-none focus:ring-2 focus:ring-[#a64d55]"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#5c3a3f] mb-2">Status</label>
              <select
                name="status"
                value={form.status || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-[#5c3a3f] focus:outline-none focus:ring-2 focus:ring-[#a64d55]"
              >
                <option value="solved">Solved</option>
                <option value="attempted">Attempted</option>
                <option value="revisit">Revisit</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#5c3a3f] mb-2">Link (optional)</label>
              <input
                name="link"
                type="url"
                value={form.link || ''}
                onChange={handleChange}
                placeholder="https://leetcode.com/problems/..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-[#5c3a3f] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#a64d55]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#5c3a3f] mb-2">Notes (optional)</label>
              <textarea
                name="notes"
                value={form.notes || ''}
                onChange={handleChange}
                rows={5}
                placeholder="Your approach, insights, time complexity..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-[#5c3a3f] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#a64d55] resize-none"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false)
                  setForm(problem)
                }}
                className="flex-1 border border-gray-300 text-[#5c3a3f] hover:bg-gray-50 font-medium py-2 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-[#a64d55] hover:bg-[#8b3f47] disabled:opacity-50 text-white font-medium py-2 rounded-lg transition-colors"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  )
}