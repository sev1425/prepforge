import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'
import CodeEditor from '../components/problems/CodeEditor'

const difficultyColor = {
  Easy:   'bg-green-100 text-green-700 border border-green-300',
  Medium: 'bg-amber-100 text-amber-700 border border-amber-300',
  Hard:   'bg-red-100 text-red-700 border border-red-300',
}

const LANGUAGES = [
  { id: 'javascript', label: 'JavaScript' },
  { id: 'python',     label: 'Python' },
  { id: 'cpp',        label: 'C++' },
  { id: 'java',       label: 'Java' },
]

const STARTER = {
  javascript: (title) => `/**\n * ${title}\n */\nfunction solve() {\n  // write your solution here\n}\n`,
  python:     (title) => `"""\n${title}\n"""\ndef solve():\n    # write your solution here\n    pass\n`,
  cpp:        (title) => `// ${title}\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // write your solution here\n    return 0;\n}\n`,
  java:       (title) => `// ${title}\nclass Solution {\n    public static void main(String[] args) {\n        // write your solution here\n    }\n}\n`,
}

export default function SolvePage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [question, setQuestion] = useState(null)
  const [loading, setLoading]   = useState(true)
  const [language, setLanguage] = useState('javascript')
  const [code, setCode]         = useState('')
  const [saving, setSaving]     = useState(false)
  const [added, setAdded]       = useState(false)
  const [darkEditor, setDarkEditor] = useState(false)

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        setLoading(true)
        const res = await api.get(`/questions/${id}`)
        setQuestion(res.data.data)
        setCode(STARTER.javascript(res.data.data.title))
      } catch {
        toast.error('Could not load that question')
        navigate('/questions')
      } finally {
        setLoading(false)
      }
    }
    fetchQuestion()
  }, [id, navigate])

  const handleLanguageChange = useCallback((lang) => {
    setLanguage(lang)
    setCode(prev => {
      // Only swap in a fresh starter template if the editor still holds
      // an untouched starter for the previous language.
      const isStillStarter = Object.values(STARTER).some(fn => fn(question?.title) === prev)
      return isStillStarter ? STARTER[lang](question?.title) : prev
    })
  }, [question])

  const handleMarkSolved = async () => {
    try {
      setSaving(true)
      await api.post(`/questions/${id}/add`)
      setAdded(true)
      toast.success('Added to your problem tracker')
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to save'
      if (msg.includes('already have')) {
        setAdded(true)
        toast('Already in your problem tracker', { icon: 'ℹ️' })
      } else {
        toast.error(msg)
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#a64d55] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!question) return null

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col bg-[#f8f3f0]">
      {/* Top bar – glassmorphism */}
      <div className="flex items-center justify-between px-4 py-2.5 glass-nav border-b border-[#a64d55]/10">
        <button
          onClick={() => navigate('/questions')}
          className="flex items-center gap-1.5 text-sm text-[#a64d55] hover:text-[#8b3f47] font-semibold transition-colors"
        >
          <span>←</span> All Problems
        </button>
        <div className="flex items-center gap-2">
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 text-[#3d2427] focus:outline-none focus:ring-2 focus:ring-[#a64d55]/40"
          >
            {LANGUAGES.map(l => (
              <option key={l.id} value={l.id}>{l.label}</option>
            ))}
          </select>
          {/* Dark/Light editor theme toggle */}
          <button
            onClick={() => setDarkEditor(prev => !prev)}
            className="text-sm px-3 py-1.5 rounded-lg border border-gray-300 text-[#5c3a3f] hover:border-[#a64d55]/60 transition-colors"
            title="Toggle editor theme"
          >
            {darkEditor ? '☀️ Light' : '🌙 Dark'}
          </button>
          <button
            onClick={handleMarkSolved}
            disabled={saving || added}
            className={`text-sm px-4 py-1.5 rounded-lg font-medium transition-colors ${
              added
                ? 'bg-green-50 text-green-600 cursor-default'
                : 'bg-[#a64d55] hover:bg-[#8b3f47] text-white disabled:opacity-50'
            }`}
          >
            {added ? '✓ Saved' : saving ? 'Saving…' : 'Mark Solved'}
          </button>
        </div>
      </div>

      {/* Split view: question | editor */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Question panel */}
        <div className="lg:w-[45%] w-full overflow-y-auto border-b lg:border-b-0 lg:border-r border-gray-200 bg-white">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-[#3d2427] mb-3">{question.title}</h1>
            <div className="flex flex-wrap gap-2 items-center mb-6">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyColor[question.difficulty]}`}>
                {question.difficulty}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-[#5c3a3f] border border-gray-200">
                {question.topic}
              </span>
              {question.frequency === 'High' && (
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-600">
                  🔥 Frequently Asked
                </span>
              )}
            </div>

            <div className="prose-sm text-[#3d2427] leading-relaxed whitespace-pre-wrap mb-6">
              {question.description || 'No description provided for this question yet.'}
            </div>

            {question.companies?.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-[#9a8085] mb-2">Asked by</h3>
                <div className="flex flex-wrap gap-2">
                  {question.companies.map(c => (
                    <span key={c} className="text-xs px-2.5 py-1 rounded-full bg-[#fdf6f4] text-[#a64d55] border border-[#a64d55]/20">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {question.link && (
              <a
                href={question.link}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-sm text-blue-600 hover:text-blue-800 underline"
              >
                View original problem ↗
              </a>
            )}
          </div>
        </div>

        {/* Editor panel */}
        <div className="flex-1 p-3">
          <CodeEditor language={language} value={code} onChange={setCode} theme={darkEditor ? 'vs-dark' : 'vs-light'} />
        </div>
      </div>
    </div>
  )
}
