'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import NavBar from '@/components/NavBar'

interface ChatMessage { role: 'user' | 'agent'; content: string }

function countKeywords(body: string, keyword: string): number {
  if (!keyword || !body) return 0
  const clean = body.replace(/<[^>]+>/g, ' ')
  const re = new RegExp(keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')
  return (clean.match(re) ?? []).length
}

function countHeadings(body: string): number {
  return (body.match(/<h[23][^>]*>/gi) ?? []).length
}

function calcScore(wordCount: number, keywordCount: number, headingCount: number): number {
  let score = 0
  if (wordCount >= 800) score += 30
  else if (wordCount >= 400) score += 15
  if (keywordCount >= 3 && keywordCount <= 10) score += 30
  else if (keywordCount >= 1) score += 15
  if (headingCount >= 3) score += 20
  else if (headingCount >= 1) score += 10
  if (wordCount >= 1200) score += 20
  return Math.min(score, 100)
}

export default function ContentPiecePage({ params }: { params: { id: string; pieceId: string } }) {
  const [piece, setPiece] = useState<any>(null)
  const [title, setTitle] = useState('')
  const [metaDesc, setMetaDesc] = useState('')
  const [h1, setH1] = useState('')
  const [body, setBody] = useState('')
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [chatInput, setChatInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    fetch(`/api/projects/${params.id}`).then(r => r.json()).then(p => {
      const found = (p.content_pieces ?? []).find((c: any) => c.id === params.pieceId)
      if (found) {
        setPiece(found)
        setTitle(found.title ?? '')
        setMetaDesc(found.meta_description ?? '')
        setBody(found.body ?? '')
        try {
          const parsed = JSON.parse(found.body ?? '{}')
          if (parsed?.h1) setH1(parsed.h1)
        } catch {}
      }
    })
  }, [params.id, params.pieceId])

  const sendChat = async () => {
    if (!chatInput.trim()) return
    const msg = chatInput
    setChatInput('')
    setChatMessages(prev => [...prev, { role: 'user', content: msg }])
    setChatLoading(true)
    try {
      const r = await fetch(`/api/content/${params.pieceId}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, current_content: body, project_id: params.id }),
      })
      const data = await r.json()
      if (data.updated_content) setBody(data.updated_content)
      setChatMessages(prev => [...prev, { role: 'agent', content: data.explanation ?? 'Content updated.' }])
    } catch (e: any) {
      setChatMessages(prev => [...prev, { role: 'agent', content: `Error: ${e.message}` }])
    } finally {
      setChatLoading(false)
    }
  }

  const approvePiece = async () => {
    await fetch(`/api/content/${params.pieceId}/approve`, { method: 'POST' })
    router.push(`/projects/${params.id}/content`)
  }

  const wordCount = body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
  const keywordCount = countKeywords(body, piece?.target_keyword ?? '')
  const headingCount = countHeadings(body)
  const score = calcScore(wordCount, keywordCount, headingCount)

  if (!piece) return <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-[#64748b]">Loading...</div>

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar projectName={title || piece.topic} />
      <div className="max-w-screen-xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-65px)]">
        <div className="lg:col-span-2 flex flex-col space-y-3 overflow-y-auto">
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" className="bg-[#12121a] border border-[#1e1e2e] rounded-lg px-3 py-2 text-lg font-bold text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-indigo-500" />
          <input value={metaDesc} onChange={e => setMetaDesc(e.target.value)} placeholder="Meta description" className="bg-[#12121a] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-indigo-500" />
          <input value={h1} onChange={e => setH1(e.target.value)} placeholder="H1" className="bg-[#12121a] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm font-medium text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-indigo-500" />
          <textarea
            value={body}
            onChange={e => setBody(e.target.value)}
            className="flex-1 min-h-96 bg-[#12121a] border border-[#1e1e2e] rounded-lg px-3 py-2.5 text-sm text-[#f1f5f9] font-mono resize-none focus:outline-none focus:border-indigo-500"
            placeholder="Article body (HTML)..."
          />
          <div className="flex gap-3">
            <div onClick={approvePiece} className="px-4 py-2 bg-[#10b981] hover:bg-emerald-400 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors">Approve</div>
            <div onClick={() => router.push(`/projects/${params.id}/content`)} className="px-4 py-2 bg-[#1a1a28] text-[#64748b] rounded-lg text-sm cursor-pointer">Back</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-4 space-y-3">
            <h3 className="font-semibold text-sm">SEO Score</h3>
            <div className={`text-4xl font-black ${score >= 70 ? 'text-emerald-400' : score >= 40 ? 'text-amber-400' : 'text-red-400'}`}>{score}</div>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between"><span className="text-[#64748b]">Word Count</span><span className={wordCount >= 800 ? 'text-emerald-400' : 'text-amber-400'}>{wordCount}</span></div>
              <div className="flex justify-between"><span className="text-[#64748b]">Keyword Mentions</span><span className={keywordCount >= 3 ? 'text-emerald-400' : 'text-amber-400'}>{keywordCount}</span></div>
              <div className="flex justify-between"><span className="text-[#64748b]">Headings (H2/H3)</span><span className={headingCount >= 3 ? 'text-emerald-400' : 'text-amber-400'}>{headingCount}</span></div>
            </div>
            {piece.target_keyword && <p className="text-xs text-[#64748b]">Target: {piece.target_keyword}</p>}
          </div>
        </div>

        <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-[#1e1e2e] font-semibold text-sm">Content Chat</div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatMessages.length === 0 && <p className="text-xs text-[#64748b]">Ask the agent to modify, improve, or expand the content.</p>}
            {chatMessages.map((m, i) => (
              <div key={i} className={`rounded-lg p-3 text-sm ${m.role === 'user' ? 'bg-indigo-600/20 text-indigo-200 ml-4' : 'bg-[#1a1a28] text-[#f1f5f9] mr-4'}`}>
                <span className="text-xs font-medium block mb-1 text-[#64748b]">{m.role === 'user' ? 'You' : 'Agent'}</span>
                {m.content}
              </div>
            ))}
            {chatLoading && <div className="bg-[#1a1a28] rounded-lg p-3 mr-4"><div className="text-xs text-[#64748b]">Agent is editing...</div></div>}
          </div>
          <div className="p-3 border-t border-[#1e1e2e] flex gap-2">
            <input
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendChat()}
              placeholder="Ask for changes..."
              className="flex-1 bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
            />
            <div onClick={!chatLoading ? sendChat : undefined} className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs cursor-pointer transition-colors">Send</div>
          </div>
        </div>
      </div>
    </div>
  )
}
