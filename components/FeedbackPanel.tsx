'use client'
import { useState, useEffect } from 'react'

interface FeedbackItem {
  id: string
  phase: string
  author: string
  content: string
  created_at: string
}

interface FeedbackPanelProps {
  projectId: string
  phase: string
}

export default function FeedbackPanel({ projectId, phase }: FeedbackPanelProps) {
  const [open, setOpen] = useState(false)
  const [feedback, setFeedback] = useState<FeedbackItem[]>([])
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    if (open) fetchFeedback()
  }, [open])

  const fetchFeedback = async () => {
    const res = await fetch(`/api/feedback?project_id=${projectId}`)
    if (res.ok) setFeedback(await res.json())
  }

  const sendFeedback = async () => {
    if (!message.trim()) return
    setSending(true)
    await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ project_id: projectId, phase, content: message }),
    })
    setMessage('')
    await fetchFeedback()
    setSending(false)
  }

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="fixed right-0 top-1/2 -translate-y-1/2 bg-indigo-600 hover:bg-indigo-500 text-white px-2 py-4 rounded-l-xl cursor-pointer shadow-lg z-40 transition-colors writing-mode-vertical"
        title="Open feedback"
        style={{ writingMode: 'vertical-rl' }}
      >
        <span className="text-xs font-medium tracking-wider">FEEDBACK</span>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="relative w-80 bg-[#12121a] border-l border-[#1e1e2e] flex flex-col h-full shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-[#1e1e2e]">
              <span className="font-semibold text-[#f1f5f9]">Feedback</span>
              <div onClick={() => setOpen(false)} className="text-[#64748b] hover:text-[#f1f5f9] cursor-pointer text-xl">×</div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {feedback.length === 0 && (
                <p className="text-[#64748b] text-sm text-center mt-8">No feedback yet</p>
              )}
              {feedback.map(f => (
                <div key={f.id} className="bg-[#0a0a0f] rounded-lg p-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-medium ${f.author === 'human' ? 'text-indigo-400' : 'text-emerald-400'}`}>{f.author}</span>
                    <span className="text-xs text-[#64748b]">{f.phase}</span>
                  </div>
                  <p className="text-sm text-[#f1f5f9]">{f.content}</p>
                  <p className="text-xs text-[#64748b]">{new Date(f.created_at).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-[#1e1e2e]">
              <div className="flex gap-2">
                <input
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendFeedback()}
                  placeholder="Add feedback..."
                  className="flex-1 bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
                />
                <div
                  onClick={!sending ? sendFeedback : undefined}
                  className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg cursor-pointer transition-colors text-sm"
                >
                  Send
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
