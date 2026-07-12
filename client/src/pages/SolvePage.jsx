import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'
import CodeEditor from '../components/problems/CodeEditor'
import { runJavascriptTests } from '../utils/evaluator'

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
  const [activeTab, setActiveTab]   = useState('description')
  const [running, setRunning]       = useState(false)
  const [testResult, setTestResult] = useState(null)

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        setLoading(true)
        setTestResult(null)
        setAdded(false)
        setActiveTab('description')
        const res = await api.get(`/questions/${id}`)
        setQuestion(res.data.data)
        setCode(STARTER.javascript(res.data.data.title))
        setLanguage('javascript')
      } catch {
        toast.error('Failed to load question')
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

  const handleRunCode = async () => {
    if (language !== 'javascript') {
      toast.error('Code evaluation is currently supported for JavaScript only.')
      return
    }
    
    setRunning(true)
    setTestResult(null)
    
    // Artificial delay for UX
    await new Promise(r => setTimeout(r, 600))
    
    const result = runJavascriptTests(code, question.examples)
    setTestResult(result)
    setRunning(false)
    
    if (result.success) {
      toast.success(`Success! Passed all ${result.passed} test cases.`)
      
      // Auto-mark as solved if not already
      if (!added) {
        try {
          await api.post(`/questions/${id}/add`)
          setAdded(true)
        } catch (e) {
          // Ignore if already added
        }
      }
      
      // Navigate to next question after short delay
      setTimeout(async () => {
        try {
          const res = await api.get('/questions')
          const questions = res.data.data
          const currentIndex = questions.findIndex(q => q._id === id)
          if (currentIndex !== -1 && currentIndex < questions.length - 1) {
            const nextQ = questions[currentIndex + 1]
            toast('Moving to next question...', { icon: '🚀' })
            navigate(`/solve/${nextQ._id}`)
          } else {
            toast('You have reached the end of the question list!', { icon: '🎉' })
          }
        } catch(e) {
          console.error(e)
        }
      }, 1500)
    } else {
      toast.error('Wrong Answer or Error. Check the test results.')
    }
  }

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
            onClick={handleRunCode}
            disabled={running}
            className={`text-sm px-4 py-1.5 rounded-lg font-bold transition-colors ${
              running ? 'bg-[#5c3a3f] text-white opacity-70' : 'bg-[#3d2427] hover:bg-[#5c3a3f] text-white'
            }`}
          >
            {running ? 'Running...' : 'Run Code'}
          </button>

          <button
            onClick={handleMarkSolved}
            disabled={saving || added}
            className={`text-sm px-4 py-1.5 rounded-lg font-medium transition-colors ${
              added
                ? 'bg-green-50 text-green-600 cursor-default'
                : 'bg-white border border-[#a64d55] hover:bg-[#fdf6f4] text-[#a64d55] disabled:opacity-50'
            }`}
          >
            {added ? '✓ Solved' : saving ? 'Saving…' : 'Mark Solved'}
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

            {/* Tabs */}
            <div className="flex gap-4 border-b border-gray-200 mb-6">
              <button
                onClick={() => setActiveTab('description')}
                className={`pb-2 text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === 'description' ? 'text-[#a64d55] border-[#a64d55]' : 'text-[#9a8085] border-transparent hover:text-[#5c3a3f]'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('solution')}
                className={`pb-2 text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === 'solution' ? 'text-[#a64d55] border-[#a64d55]' : 'text-[#9a8085] border-transparent hover:text-[#5c3a3f]'
                }`}
              >
                Solution
              </button>
            </div>

            {activeTab === 'description' ? (
              <>
                <div className="prose-sm text-[#3d2427] leading-relaxed whitespace-pre-wrap mb-6">
                  {question.description || 'No description provided for this question yet.'}
                </div>

                {question.examples?.length > 0 && (
                  <div className="mb-6 space-y-4">
                    <h3 className="text-sm font-bold text-[#3d2427]">Examples:</h3>
                    {question.examples.map((ex, i) => (
                      <div key={i} className="bg-gray-50 rounded-lg p-3 text-sm font-mono text-[#5c3a3f]">
                        <p><strong className="text-[#a64d55]">Input:</strong> {ex.input}</p>
                        <p><strong className="text-[#a64d55]">Output:</strong> {ex.output}</p>
                        {ex.explanation && <p className="mt-2 text-[#9a8085] text-xs font-sans whitespace-pre-wrap"><strong>Explanation:</strong> {ex.explanation}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {question.constraints?.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-sm font-bold text-[#3d2427] mb-2">Constraints:</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      {question.constraints.map((c, i) => (
                        <li key={i} className="text-sm font-mono text-[#5c3a3f]">{c}</li>
                      ))}
                    </ul>
                  </div>
                )}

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
                    className="inline-block text-sm text-blue-600 hover:text-blue-800 underline mb-6"
                  >
                    View original problem ↗
                  </a>
                )}
              </>
            ) : (
              <div className="prose-sm text-[#3d2427] leading-relaxed whitespace-pre-wrap">
                {question.solution ? (
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    {question.solution}
                  </div>
                ) : (
                  <div className="text-center py-10 bg-gray-50 rounded-xl border border-gray-200 border-dashed">
                    <span className="text-2xl mb-2 block">🔒</span>
                    <p className="text-[#9a8085] font-medium">No solution provided for this question yet.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Editor panel */}
        <div className="flex-1 flex flex-col p-3 h-full overflow-hidden">
          <div className="flex-1 overflow-hidden min-h-[300px]">
            <CodeEditor language={language} value={code} onChange={setCode} theme={darkEditor ? 'vs-dark' : 'vs-light'} />
          </div>

          {/* Test Results Panel */}
          {testResult && (
            <div className={`mt-3 p-4 rounded-lg border ${testResult.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} shrink-0 max-h-[250px] overflow-y-auto`}>
              <h3 className={`font-bold mb-2 ${testResult.success ? 'text-green-800' : 'text-red-800'}`}>
                {testResult.success ? '🎉 All Test Cases Passed!' : '❌ Test Case Failed'}
              </h3>
              
              {testResult.error ? (
                <div className="text-sm font-mono bg-red-100 p-2 rounded text-red-900 whitespace-pre-wrap">
                  {testResult.error}
                </div>
              ) : (
                <div className="text-sm">
                  <p className="mb-2 text-[#5c3a3f]">Passed {testResult.passed} / {testResult.total} cases.</p>
                  
                  {testResult.failedTestCase && (
                    <div className="space-y-2 font-mono text-xs">
                      <div>
                        <strong className="text-red-800">Input:</strong>
                        <div className="bg-white p-1.5 rounded border border-red-100 mt-1">{testResult.failedTestCase.input}</div>
                      </div>
                      <div>
                        <strong className="text-green-700">Expected Output:</strong>
                        <div className="bg-white p-1.5 rounded border border-red-100 mt-1">{testResult.failedTestCase.expected}</div>
                      </div>
                      <div>
                        <strong className="text-red-700">Your Output:</strong>
                        <div className="bg-white p-1.5 rounded border border-red-100 mt-1">{testResult.failedTestCase.actual}</div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
