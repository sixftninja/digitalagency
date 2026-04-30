'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import NavBar from '@/components/NavBar'
import PhaseTimeline from '@/components/PhaseTimeline'
import AgentRunButton from '@/components/AgentRunButton'
import CheckpointGate from '@/components/CheckpointGate'
import FeedbackPanel from '@/components/FeedbackPanel'

export default function ExecutionDirectionPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<any>(null)
  const [checkpoint, setCheckpoint] = useState<any>(null)
  const router = useRouter()

  const load = async () => {
    const r = await fetch(`/api/projects/${params.id}`)
    const p = await r.json()
    setProject(p)
    const cp = (p.checkpoints ?? []).filter((c: any) => c.step_name === 'execution_direction').sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0]
    setCheckpoint(cp ?? null)
  }

  useEffect(() => { load() }, [params.id])

  const runAgent = async () => {
    const r = await fetch(`/api/agent/${params.id}/execute-direction`, { method: 'POST' })
    if (!r.ok) throw new Error(await r.text())
    await load()
  }

  const approve = async () => {
    await fetch(`/api/checkpoints/${checkpoint.id}/approve`, { method: 'POST' })
    router.push(`/projects/${params.id}/research`)
  }

  const modify = async (modified: string) => {
    await fetch(`/api/checkpoints/${checkpoint.id}/modify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modified_output: modified }),
    })
    await load()
  }

  const reject = async (reason: string) => {
    await fetch(`/api/checkpoints/${checkpoint.id}/reject`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason }),
    })
    await load()
  }

  if (!project) return <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-[#64748b]">Loading...</div>

  let output: any = null
  try { if (checkpoint?.agent_output) output = JSON.parse(checkpoint.agent_output) } catch {}

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar projectName={project.name} />
      <PhaseTimeline currentPhase="execution_direction" />

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        <h1 className="text-2xl font-bold">Execution Direction</h1>

        {(!checkpoint || checkpoint.status === 'rejected') && (
          <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6">
            {checkpoint?.status === 'rejected' && (
              <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                Rejected: {checkpoint.human_notes}
              </div>
            )}
            <p className="text-[#64748b] mb-4 text-sm">Generate a strategic execution direction based on your intake form.</p>
            <AgentRunButton label="Generate Execution Direction" onRun={runAgent} />
          </div>
        )}

        {checkpoint && checkpoint.status !== 'rejected' && (
          <CheckpointGate checkpoint={checkpoint} onApprove={approve} onModify={modify} onReject={reject}>
            {output && (
              <div className="space-y-4">
                {output.strategic_summary && (
                  <div>
                    <h3 className="text-xs font-semibold text-[#64748b] uppercase tracking-wide mb-1">Strategic Summary</h3>
                    <p className="text-sm text-[#f1f5f9]">{output.strategic_summary}</p>
                  </div>
                )}
                {output.competitive_positioning && (
                  <div>
                    <h3 className="text-xs font-semibold text-[#64748b] uppercase tracking-wide mb-1">Competitive Positioning</h3>
                    <p className="text-sm text-[#f1f5f9]">{output.competitive_positioning}</p>
                  </div>
                )}
                {output.keyword_strategy && (
                  <div>
                    <h3 className="text-xs font-semibold text-[#64748b] uppercase tracking-wide mb-1">Keyword Strategy</h3>
                    <p className="text-sm text-[#f1f5f9]">{output.keyword_strategy}</p>
                  </div>
                )}
                {output.recommended_first_steps?.length > 0 && (
                  <div>
                    <h3 className="text-xs font-semibold text-[#64748b] uppercase tracking-wide mb-1">First Steps</h3>
                    <ul className="list-disc list-inside space-y-1">
                      {output.recommended_first_steps.map((s: string, i: number) => (
                        <li key={i} className="text-sm text-[#f1f5f9]">{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </CheckpointGate>
        )}

        {checkpoint?.status === 'approved' && (
          <div
            onClick={() => router.push(`/projects/${params.id}/research`)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors"
          >
            View Research →
          </div>
        )}
      </div>

      <FeedbackPanel projectId={params.id} phase="execution_direction" />
    </div>
  )
}
