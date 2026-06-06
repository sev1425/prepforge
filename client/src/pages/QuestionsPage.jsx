import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'

const difficultyColor = {
  Easy:   'bg-green-500/20 text-green-300 border border-green-500/20',
  Medium: 'bg-amber-500/20 text-amber-300 border border-amber-500/20',
  Hard:   'bg-red-500/20 text-red-300 border border-red-500/20',
}

const frequencyColor = {
  High: 'bg-purple-500/20 text-purple-300 border border-purple-500/20',
  Medium: 'bg-blue-500/20 text-blue-300 border border-blue-500/20',
  Low: 'bg-gray-500/20 text-gray-300 border border-gray-500/20',
}

const TOPICS = [
  'Arrays', 'Strings', 'LinkedList', 'Stack', 'Queue', 'Trees', 'Graphs',
  'Dynamic Programming', 'Greedy', 'Backtracking', 'Binary Search', 'Sorting',
  'Hashing', 'Heap', 'Math', 'Bit Manipulation', 'Two Pointers', 'Sliding Window',
  'Recursion', 'Other',
]

export default function QuestionsPage() {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [topicFilter, setTopicFilter] = useState('All')
  const [diffFilter, setDiffFilter] = useState('All')
  const [adding, setAdding] = useState({})
  const [userProblems, setUserProblems] = useState([])

  useEffect(() => {
    fetchQuestions()
    fetchUserProblems()
  }, [])

  const fetchQuestions = async () => {
    try {
      setLoading(true)
      const res = await api.get('/questions')
      setQuestions(res.data.data)
    } catch (err) {
      toast.error('Failed to load questions')
    } finally {
      setLoading(false)
    }
  }

  const fetchUserProblems = async () => {
    try {
      const res = await api.get('/problems')
      setUserProblems(res.data.data.map(p => p.title))
    } catch (err) {
      console.error('Failed to load user problems')
    }
  }

  const handleAddQuestion = async (questionId, title) => {
    try {
      setAdding(prev => ({ ...prev, [questionId]: true }))
      await api.post(`/questions/${questionId}/add`)
      setUserProblems(prev => [...prev, title])
      toast.success('Problem added to your list!')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add problem')
    } finally {
      setAdding(prev => ({ ...prev, [questionId]: false }))
    }
  }

  const filtered = questions.filter(q => {
    if (topicFilter !== 'All' && q.topic !== topicFilter) return false
    if (diffFilter !== 'All' && q.difficulty !== diffFilter) return false
    return true
  })

  const isInUserList = (title) => userProblems.includes(title)

  return (
    <div className="min-h-screen p-4 sm:p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#5c3a3f]">DSA Questions Library</h1>
        <p className="text-[#9a8085] text-sm mt-1">
          Browse and add questions to your learning list
        </p>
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

        <span className="text-[#9a8085] text-sm self-center ml-auto">
          {filtered.length} question{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {loading ? (
        <div className="flex justify-center py-24">
          <div className="w-8 h-8 border-4 border-[#a64d55] border-t-transparent rounded-full animate-spin" />
        </div>

      ) : filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-[#9a8085] text-lg">No questions match your filters.</p>
        </div>

      ) : (
        <div className="rounded-xl overflow-hidden border border-[#a64d55]/20 bg-white shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#a64d55]/5 border-b border-[#a64d55]/20">
              <tr>
                <th className="px-4 py-3 text-[#5c3a3f] font-medium">Title</th>
                <th className="px-4 py-3 text-[#5c3a3f] font-medium hidden sm:table-cell">Topic</th>
                <th className="px-4 py-3 text-[#5c3a3f] font-medium">Difficulty</th>
                <th className="px-4 py-3 text-[#5c3a3f] font-medium hidden md:table-cell">Frequency</th>
                <th className="px-4 py-3 text-[#5c3a3f] font-medium text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#a64d55]/10">
              {filtered.map(question => {
                const inUserList = isInUserList(question.title)
                return (
                  <tr key={question._id} className="bg-white hover:bg-[#a64d55]/5 transition-colors">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium text-[#5c3a3f]">{question.title}</p>
                        {question.link && (
                          <a
                            href={question.link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-[#a64d55]/80 hover:text-[#a64d55] transition-colors"
                          >
                            View on LeetCode
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#5c3a3f] hidden sm:table-cell text-xs">
                      {question.topic}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColor[question.difficulty]}`}>
                        {question.difficulty}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${frequencyColor[question.frequency]}`}>
                        {question.frequency}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleAddQuestion(question._id, question.title)}
                        disabled={adding[question._id] || inUserList}
                        className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                          inUserList
                            ? 'bg-green-500/20 text-green-300 border border-green-500/20 cursor-not-allowed'
                            : 'bg-[#a64d55] hover:bg-[#8b3f47] text-white disabled:opacity-50 disabled:cursor-not-allowed'
                        }`}
                      >
                        {inUserList ? '✓ Added' : adding[question._id] ? 'Adding...' : 'Add'}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
