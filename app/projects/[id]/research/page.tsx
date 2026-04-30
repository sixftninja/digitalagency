'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import NavBar from '@/components/NavBar'
import PhaseTimeline from '@/components/PhaseTimeline'
import AgentRunButton from '@/components/AgentRunButton'
import CheckpointGate from '@/components/CheckpointGate'
import FeedbackPanel from '@/components/FeedbackPanel'

const TABS = ['competitor_research', 'website_audit', 'keyword_research'] as const
type Tab = typeof TABS[number]

const TAB_LABELS: Record<Tab, string> = {
  competitor_research: 'Competitor Research',
  website_audit: 'Website Audit',
  keyword_research: 'Keyword Research',
}

const AGENT_ROUTES: Record<Tab, string> = {
  competitor_research: 'competitor-research',
  website_audit: 'website-audit',
  keyword_research: 'keyword-research',
}

export default function ResearchPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<Tab>('competitor_research')
  const router = useRouter()

  const load = async () => {
    const r = await fetch(`/api/projects/${params.id}`)
    setProject(await r.json())
  }
  useEffect(() => { load() }, [params.id])

  const getCheckpoint = (stepName: string) => {
    return (project?.checkpoints ?? [])
      .filter((c: any) => c.step_name === stepName)
      .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0] ?? null
  }

  const runAgent = async (tab: Tab) => {
    const r = await fetch(`/api/agent/${params.id}/${AGENT_ROUTES[tab]}`, { method: 'POST' })
    if (!r.ok) throw new Error(await r.text())
    await load()
  }

  const approve = async (cpId: string) => {
    await fetch(`/api/checkpoints/${cpId}/approve`, { method: 'POST' })
    await load()
  }
  const modify = async (cpId: string, modified: string) => {
    await fetch(`/api/checkpoints/${cpId}/modify`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ modified_output: modified }) })
    await load()
  }
  const reject = async (cpId: string, reason: string) => {
    await fetch(`/api/checkpoints/${cpId}/reject`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reason }) })
    await load()
  }

  const allApproved = TABS.every(t => getCheckpoint(t)?.status === 'approved')

  if (!project) return <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-[#64748b]">Loading...</div>

  const cp = getCheckpoint(activeTab)
  let output: any = null
  try { if (cp?.agent_output) output = JSON.parse(cp.agent_output) } catch {}

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar projectName={project.name} />
      <PhaseTimeline currentPhase="research" />

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <h1 className="text-2xl font-bold">Research</h1>

        <div className="flex gap-1 bg-[#12121a] border border-[#1e1e2e] rounded-lg p-1">
          {TABS.map(tab => {
            const tabCp = getCheckpoint(tab)
            return (
              <div
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 text-center py-2 px-3 rounded-md text-sm font-medium cursor-pointer transition-colors ${activeTab === tab ? 'bg-indigo-600 text-white' : 'text-[#64748b] hover:text-[#f1f5f9]'}`}
              >
                {TAB_LABELS[tab]}
                {tabCp?.status === 'approved' && <span className="ml-1.5 text-emerald-400">✓</span>}
              </div>
            )
          })}
        </div>

        {(!cp || cp.status === 'rejected') && (
          <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6">
            {cp?.status === 'rejected' && <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">Rejected: {cp.human_notes}</div>}
            <AgentRunButton label={`Run ${TAB_LABELS[activeTab]}`} onRun={() => runAgent(activeTab)} />
          </div>
        )}

        {cp && cp.status !== 'rejected' && (
          <CheckpointGate checkpoint={cp} onApprove={() => approve(cp.id)} onModify={(m) => modify(cp.id, m)} onReject={(r) => reject(cp.id, r)}>
            {activeTab === 'competitor_research' && output?.competitors && (
              <div className="space-y-3">
                {output.competitors.map((c: any, i: number) => (
                  <div key={i} className="bg-[#0a0a0f] rounded-lg p-4">
                    <p className="font-mono text-indigo-400 font-medium mb-2">{c.url}</p>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div><span className="text-[#64748b]">Authority: </span><span>{c.estimated_authority}</span></div>
                      <div><span className="text-[#64748b]">Positioning: </span><span>{c.keyword_positioning}</span></div>
                    </div>
                    {c.identified_weaknesses?.length > 0 && (
                      <div className="mt-2"><span className="text-xs text-[#64748b]">Weaknesses: </span><span className="text-xs">{c.identified_weaknesses.join(', ')}</span></div>
                    )}
                  </div>
                ))}
                {output.overall_opportunity_summary && <p className="text-sm text-[#f1f5f9]">{output.overall_opportunity_summary}</p>}
              </div>
            )}

            {activeTab === 'website_audit' && output && (
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-3">
                  {[['Overall', output.overall_score], ['Performance', output.performance_score], ['SEO', output.seo_score], ['Accessibility', output.accessibility_score]].map(([label, score]) => (
                    <div key={label} className="bg-[#0a0a0f] rounded-lg p-3 text-center">
                      <p className={`text-2xl font-bold ${Number(score) >= 80 ? 'text-emerald-400' : Number(score) >= 60 ? 'text-amber-400' : 'text-red-400'}`}>{score ?? '—'}</p>
                      <p className="text-xs text-[#64748b]">{label}</p>
                    </div>
                  ))}
                </div>
                {output.critical_issues?.map((issue: any, i: number) => (
                  <div key={i} className="bg-[#0a0a0f] border border-red-500/20 rounded-lg p-3">
                    <p className="text-sm font-medium text-red-400">{issue.issue}</p>
                    <p className="text-xs text-[#64748b] mt-1">Impact: {issue.impact}</p>
                    <p className="text-xs text-emerald-400 mt-1">Fix: {issue.fix}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'keyword_research' && output?.keywords && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-[#64748b] text-xs border-b border-[#1e1e2e]">
                      <th className="text-left py-2 pr-4">Keyword</th>
                      <th className="text-left py-2 pr-4">Intent</th>
                      <th className="text-left py-2 pr-4">Difficulty</th>
                      <th className="text-left py-2">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {output.keywords.map((kw: any, i: number) => (
                      <tr key={i} className="border-b border-[#1e1e2e]/50">
                        <td className="py-2 pr-4 font-mono text-xs">{kw.keyword}</td>
                        <td className="py-2 pr-4">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${kw.intent === 'transactional' ? 'bg-emerald-500/20 text-emerald-400' : kw.intent === 'navigational' ? 'bg-blue-500/20 text-blue-400' : 'bg-[#1a1a28] text-[#64748b]'}`}>
                            {kw.intent}
                          </span>
                        </td>
                        <td className="py-2 pr-4">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${kw.estimated_difficulty === 'high' ? 'bg-red-500/20 text-red-400' : kw.estimated_difficulty === 'medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                            {kw.estimated_difficulty}
                          </span>
                        </td>
                        <td className="py-2 text-indigo-400 font-medium">{kw.priority_score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CheckpointGate>
        )}

        {allApproved && (
          <div>
            <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6 mb-4">
              <h3 className="font-semibold mb-3 text-[#f1f5f9]">Research Report</h3>
              <p className="text-sm text-[#64748b]">All research phases approved. Competitor, technical, and keyword data collected.</p>
            </div>
            <div
              onClick={() => router.push(`/projects/${params.id}/strategy`)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors"
            >
              Proceed to Strategy →
            </div>
          </div>
        )}
      </div>

      <FeedbackPanel projectId={params.id} phase="research" />
    </div>
  )
}
