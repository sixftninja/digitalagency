'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import NavBar from '@/components/NavBar'
import PhaseTimeline from '@/components/PhaseTimeline'
import AgentRunButton from '@/components/AgentRunButton'
import FeedbackPanel from '@/components/FeedbackPanel'

export default function ContentPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<any>(null)
  const [showModal, setShowModal] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState<any>(null)
  const [targetKeyword, setTargetKeyword] = useState('')
  const router = useRouter()

  const load = async () => {
    const r = await fetch(`/api/projects/${params.id}`)
    setProject(await r.json())
  }
  useEffect(() => { load() }, [params.id])

  const getTopics = () => {
    const pillarsCp = (project?.checkpoints ?? [])
      .filter((c: any) => c.step_name === 'content_pillars' && c.status === 'approved')
      .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0]
    if (!pillarsCp?.agent_output) return []
    try {
      const parsed = JSON.parse(pillarsCp.agent_output)
      return (parsed.pillars ?? []).flatMap((p: any) => (p.buckets ?? []).flatMap((b: any) => (b.topics ?? []).map((t: any) => ({ ...t, pillar: p.name, bucket: b.name }))))
    } catch { return [] }
  }

  const topics = getTopics()

  const generateDraft = async () => {
    if (!selectedTopic) return
    const r = await fetch(`/api/agent/${params.id}/content-draft`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic: selectedTopic.title, target_keyword: targetKeyword || selectedTopic.target_keyword }),
    })
    if (!r.ok) throw new Error(await r.text())
    const { piece_id } = await r.json()
    setShowModal(false)
    router.push(`/projects/${params.id}/content/${piece_id}`)
  }

  const STATUS_COLORS: Record<string, string> = {
    draft: 'bg-[#1a1a28] text-[#64748b]',
    approved: 'bg-emerald-500/20 text-emerald-400',
    rejected: 'bg-red-500/20 text-red-400',
  }

  if (!project) return <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-[#64748b]">Loading...</div>

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar projectName={project.name} />
      <PhaseTimeline currentPhase="content" />

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Content</h1>
          <div
            onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors"
          >
            + Generate New Content Piece
          </div>
        </div>

        <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl overflow-hidden">
          {project.content_pieces?.length === 0 || !project.content_pieces ? (
            <div className="p-8 text-center text-[#64748b] text-sm">No content pieces yet. Generate your first one above.</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[#64748b] text-xs border-b border-[#1e1e2e]">
                  <th className="text-left px-5 py-3">Title</th>
                  <th className="text-left px-4 py-3">Target Keyword</th>
                  <th className="text-left px-4 py-3">Status</th>
                  <th className="text-left px-4 py-3">Words</th>
                  <th className="text-left px-4 py-3">Created</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {project.content_pieces.map((piece: any) => (
                  <tr key={piece.id} className="border-b border-[#1e1e2e]/50 hover:bg-[#1a1a28]/30">
                    <td className="px-5 py-3 font-medium">{piece.title ?? piece.topic}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[#64748b]">{piece.target_keyword}</td>
                    <td className="px-4 py-3"><span className={`text-xs px-2 py-1 rounded-full ${STATUS_COLORS[piece.status] ?? STATUS_COLORS.draft}`}>{piece.status}</span></td>
                    <td className="px-4 py-3 text-[#64748b]">{piece.word_count}</td>
                    <td className="px-4 py-3 text-[#64748b]">{new Date(piece.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div onClick={() => router.push(`/projects/${params.id}/content/${piece.id}`)} className="text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer">Edit →</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowModal(false)} />
          <div className="relative bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6 w-full max-w-md space-y-4">
            <h2 className="font-semibold text-lg">Generate Content Piece</h2>
            <div className="space-y-2">
              <label className="text-sm text-[#64748b]">Select Topic</label>
              <select
                value={selectedTopic?.title ?? ''}
                onChange={e => {
                  const t = topics.find((t: any) => t.title === e.target.value)
                  setSelectedTopic(t ?? null)
                  setTargetKeyword(t?.target_keyword ?? '')
                }}
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2.5 text-sm text-[#f1f5f9] focus:outline-none focus:border-indigo-500"
              >
                <option value="">-- Select a topic --</option>
                {topics.map((t: any, i: number) => <option key={i} value={t.title}>{t.title} ({t.pillar})</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-[#64748b]">Target Keyword</label>
              <input
                value={targetKeyword}
                onChange={e => setTargetKeyword(e.target.value)}
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2.5 text-sm text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
                placeholder="Target keyword"
              />
            </div>
            <div className="flex gap-3">
              <AgentRunButton label="Generate Draft" onRun={generateDraft} disabled={!selectedTopic} />
              <div onClick={() => setShowModal(false)} className="px-4 py-2.5 bg-[#1a1a28] text-[#64748b] rounded-lg text-sm cursor-pointer">Cancel</div>
            </div>
          </div>
        </div>
      )}

      <FeedbackPanel projectId={params.id} phase="content" />
    </div>
  )
}
