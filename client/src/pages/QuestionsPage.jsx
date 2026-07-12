import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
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

export default function QuestionsPage() {
  const navigate = useNavigate()
  const [questions, setQuestions]       = useState([])
  const [loading, setLoading]           = useState(true)
  const [topicFilter, setTopicFilter]   = useState('All')
  const [diffFilter, setDiffFilter]     = useState('All')
  const [search, setSearch]             = useState('')
  const [adding, setAdding]             = useState({})
  const [userProblems, setUserProblems] = useState([])

  useEffect(() => {
    fetchQuestions()
    fetchUserProblems()
    // eslint-disable-next-line react-hooks/set-state-in-effect
  }, [])

  const fetchQuestions = async () => {
    try {
      setLoading(true)
      const res = await api.get('/questions')
      setQuestions(res.data.data)
    } catch {
      toast.error('Failed to load questions')
    } finally {
      setLoading(false)
    }
  }

  const fetchUserProblems = async () => {
    try {
      const res = await api.get('/problems')
      setUserProblems(res.data.data.map(p => p.title))
    } catch {
      // silent
    }
  }

  const handleAdd = async (q) => {
    try {
      setAdding(prev => ({ ...prev, [q._id]: true }))
      await api.post(`/questions/${q._id}/add`)
      setUserProblems(prev => [...prev, q.title])
      toast.success(`Added "${q.title}" to My Problems!`)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add')
    } finally {
      setAdding(prev => ({ ...prev, [q._id]: false }))
    }
  }

  // Topic counts
  const topicCounts = questions.reduce((acc, q) => {
    acc[q.topic] = (acc[q.topic] || 0) + 1
    return acc
  }, {})

  const filtered = questions.filter(q => {
    if (topicFilter !== 'All' && q.topic !== topicFilter) return false
    if (diffFilter  !== 'All' && q.difficulty !== diffFilter) return false
    if (search && !q.title.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const isAdded = (title) => userProblems.includes(title)

  return (
    <div className="min-h-screen bg-[#f8f3f0]">
      {/* Header */}
      <div className="max-w-5xl mx-auto px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-[#3d2427]">Problems</h1>
            <p className="text-xs text-[#9a8085] mt-0.5">{filtered.length} / {questions.length} problems</p>
          </div>
          {/* Difficulty filter */}
          <div className="flex gap-2">
            {['All', 'Easy', 'Medium', 'Hard'].map(d => (
              <button
                key={d}
                onClick={() => setDiffFilter(d)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  diffFilter === d
                    ? d === 'All'    ? 'bg-[#3d2427] text-white'
                    : d === 'Easy'   ? 'bg-green-500 text-white'
                    : d === 'Medium' ? 'bg-yellow-500 text-white'
                                     : 'bg-red-500 text-white'
                    : 'bg-white border border-gray-200 text-[#9a8085] hover:border-[#a64d55]/40'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Search bar */}
        <div className="relative mb-4">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9a8085]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search problems..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-[#3d2427] placeholder-[#9a8085] focus:outline-none focus:border-[#a64d55]/60"
          />
        </div>

        {/* Topic chips */}
        <div className="flex gap-2 flex-wrap mb-4">
          {TOPICS.map(t => (
            <button
              key={t}
              onClick={() => setTopicFilter(t)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                topicFilter === t
                  ? 'bg-[#a64d55] text-white'
                  : 'bg-white border border-gray-200 text-[#5c3a3f] hover:border-[#a64d55]/40'
              }`}
            >
              {t}
              {t !== 'All' && topicCounts[t] ? (
                <span className={`ml-1 text-[10px] ${topicFilter === t ? 'opacity-70' : 'text-[#9a8085]'}`}>
                  {topicCounts[t]}
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      {/* Problem List */}
      <div className="max-w-5xl mx-auto px-4 pb-24">
        {loading ? (
          <div className="flex justify-center py-24">
            <div className="w-7 h-7 border-4 border-[#a64d55] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 text-[#9a8085]">No problems match your filters.</div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-[40px_1fr_90px_90px_180px] gap-2 px-4 py-2.5 border-b border-gray-100 bg-gray-50">
              <span className="text-xs font-medium text-[#9a8085]">#</span>
              <span className="text-xs font-medium text-[#9a8085]">Title</span>
              <span className="text-xs font-medium text-[#9a8085]">Acceptance</span>
              <span className="text-xs font-medium text-[#9a8085]">Difficulty</span>
              <span className="text-xs font-medium text-[#9a8085] text-right">Action</span>
            </div>

            {filtered.map((q, idx) => {
              const added = isAdded(q.title)
              return (
                <div
                  key={q._id}
                  className={`grid grid-cols-[40px_1fr_90px_90px_180px] gap-2 px-4 py-3.5 items-center border-b border-gray-50 hover:bg-[#fdf6f4] transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}
                >
                  {/* # */}
                  <span className="text-xs text-[#9a8085] font-mono">{idx + 1}</span>

                  {/* Title + companies */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigate(`/questions/${q._id}/solve`)}
                        className="text-sm font-medium text-[#3d2427] hover:text-[#a64d55] transition-colors truncate text-left"
                      >
                        {q.title}
                      </button>
                      {q.frequency === 'High' && (
                        <span className="text-[10px] bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded font-medium hidden sm:inline">🔥 Hot</span>
                      )}
                    </div>
                    {q.companies?.length > 0 && (
                      <p className="text-[10px] text-[#9a8085] mt-0.5 truncate">
                        {q.companies.slice(0, 3).join(' · ')}
                      </p>
                    )}
                  </div>

                  {/* Acceptance */}
                  <span className="text-xs text-[#5c3a3f]">
                    {q.acceptanceRate?.toFixed(1) ?? '—'}%
                  </span>

                  {/* Difficulty */}
                  <span className={`text-xs font-semibold ${diffStyle[q.difficulty]}`}>
                    {q.difficulty}
                  </span>

                  {/* Action */}
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => navigate(`/questions/${q._id}/solve`)}
                      className="text-xs px-3 py-1 rounded-lg font-medium bg-[#3d2427] hover:bg-[#2a1a1c] text-white transition-colors"
                    >
                      Solve
                    </button>
                    <button
                      onClick={() => !added && handleAdd(q)}
                      disabled={adding[q._id] || added}
                      className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors ${
                        added
                          ? 'text-green-600 bg-green-50 cursor-default'
                          : 'bg-[#a64d55] hover:bg-[#8b3f47] text-white disabled:opacity-50'
                      }`}
                    >
                      {added ? '✓ Added' : adding[q._id] ? '...' : '+ Add'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
