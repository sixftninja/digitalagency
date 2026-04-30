'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import NavBar from '@/components/NavBar'
import PhaseTimeline from '@/components/PhaseTimeline'
import AgentRunButton from '@/components/AgentRunButton'
import CheckpointGate from '@/components/CheckpointGate'
import FeedbackPanel from '@/components/FeedbackPanel'

const TABS = ['eeat_plan', 'content_pillars', 'delivery_plan'] as const
type Tab = typeof TABS[number]

export default function StrategyPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<Tab>('eeat_plan')
  const [brandDirection, setBrandDirection] = useState('')
  const [savingBrand, setSavingBrand] = useState(false)
  const router = useRouter()

  const load = async () => {
    const r = await fetch(`/api/projects/${params.id}`)
    const p = await r.json()
    setProject(p)
    if (p.form1?.brand_direction) setBrandDirection(p.form1.brand_direction)
  }
  useEffect(() => { load() }, [params.id])

  const getCheckpoint = (stepName: string) => {
    return (project?.checkpoints ?? [])
      .filter((c: any) => c.step_name === stepName)
      .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0] ?? null
  }

  const saveBrandDirection = async () => {
    setSavingBrand(true)
    await fetch(`/api/projects/${params.id}/brand-direction`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ brand_direction: brandDirection }),
    })
    await load()
    setSavingBrand(false)
  }

  const runAgent = async (tab: Tab) => {
    const route = tab === 'eeat_plan' ? 'eeat-plan' : 'content-pillars'
    const r = await fetch(`/api/agent/${params.id}/${route}`, { method: 'POST' })
    if (!r.ok) throw new Error(await r.text())
    await load()
  }

  const approve = async (cpId: string) => { await fetch(`/api/checkpoints/${cpId}/approve`, { method: 'POST' }); await load() }
  const modify = async (cpId: string, m: string) => { await fetch(`/api/checkpoints/${cpId}/modify`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ modified_output: m }) }); await load() }
  const reject = async (cpId: string, reason: string) => { await fetch(`/api/checkpoints/${cpId}/reject`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reason }) }); await load() }

  if (!project) return <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-[#64748b]">Loading...</div>

  const eeatCp = getCheckpoint('eeat_plan')
  const pillarsCp = getCheckpoint('content_pillars')
  const hasBrand = !!project.form1?.brand_direction
  const eeatApproved = eeatCp?.status === 'approved'
  const pillarsApproved = pillarsCp?.status === 'approved'
  const allApproved = eeatApproved && pillarsApproved

  const cp = activeTab === 'eeat_plan' ? eeatCp : activeTab === 'content_pillars' ? pillarsCp : null
  let output: any = null
  try { if (cp?.agent_output) output = JSON.parse(cp.agent_output) } catch {}

  let pillarsOutput: any = null
  try { if (pillarsCp?.agent_output) pillarsOutput = JSON.parse(pillarsCp.agent_output) } catch {}

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar projectName={project.name} />
      <PhaseTimeline currentPhase="strategy" />

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <h1 className="text-2xl font-bold">Strategy</h1>

        {!hasBrand && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6 space-y-3">
            <p className="font-semibold text-amber-400">Human Input Required</p>
            <p className="text-sm text-[#64748b]">Define your brand voice and communication strategy to unlock EEAT planning.</p>
            <textarea
              value={brandDirection}
              onChange={e => setBrandDirection(e.target.value)}
              placeholder="Describe your brand voice, tone, values, and communication strategy..."
              rows={4}
              className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2.5 text-sm text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-amber-500 resize-none"
            />
            <div
              onClick={!savingBrand ? saveBrandDirection : undefined}
              className="inline-flex px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-sm cursor-pointer transition-colors"
            >
              {savingBrand ? 'Saving...' : 'Save Brand Direction'}
            </div>
          </div>
        )}

        <div className="flex gap-1 bg-[#12121a] border border-[#1e1e2e] rounded-lg p-1">
          {TABS.map(tab => (
            <div
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 text-center py-2 px-3 rounded-md text-sm font-medium cursor-pointer transition-colors ${activeTab === tab ? 'bg-indigo-600 text-white' : 'text-[#64748b] hover:text-[#f1f5f9]'}`}
            >
              {tab === 'eeat_plan' ? 'EEAT Plan' : tab === 'content_pillars' ? 'Content Pillars' : 'Delivery Plan'}
              {tab === 'eeat_plan' && eeatApproved && <span className="ml-1.5 text-emerald-400">✓</span>}
              {tab === 'content_pillars' && pillarsApproved && <span className="ml-1.5 text-emerald-400">✓</span>}
            </div>
          ))}
        </div>

        {activeTab === 'delivery_plan' ? (
          <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6">
            {!pillarsApproved ? (
              <p className="text-[#64748b] text-sm">Approve content pillars to unlock the delivery plan.</p>
            ) : (
              <div className="space-y-3">
                <h3 className="font-semibold">Content Delivery Plan</h3>
                {pillarsOutput?.pillars?.map((pillar: any, i: number) => (
                  <div key={i} className="bg-[#0a0a0f] rounded-lg p-4">
                    <p className="font-medium text-indigo-400">{pillar.name}</p>
                    <p className="text-sm text-[#64748b] mt-1">{pillar.description}</p>
                    <p className="text-xs text-[#64748b] mt-2">{pillar.buckets?.length ?? 0} content buckets</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {activeTab === 'eeat_plan' && !hasBrand && (
              <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6 text-[#64748b] text-sm">Save brand direction above to run EEAT plan.</div>
            )}
            {activeTab === 'content_pillars' && !eeatApproved && (
              <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6 text-[#64748b] text-sm">Approve EEAT plan first to unlock content pillars.</div>
            )}
            {(activeTab === 'eeat_plan' ? hasBrand : eeatApproved) && (!cp || cp.status === 'rejected') && (
              <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6">
                {cp?.status === 'rejected' && <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">Rejected: {cp.human_notes}</div>}
                <AgentRunButton label={`Run ${activeTab === 'eeat_plan' ? 'EEAT Plan' : 'Content Pillars'}`} onRun={() => runAgent(activeTab as any)} />
              </div>
            )}
            {cp && cp.status !== 'rejected' && (activeTab === 'eeat_plan' ? hasBrand : eeatApproved) && (
              <CheckpointGate checkpoint={cp} onApprove={() => approve(cp.id)} onModify={(m) => modify(cp.id, m)} onReject={(r) => reject(cp.id, r)}>
                {output && (
                  <div className="space-y-3">
                    {activeTab === 'eeat_plan' && ['experience_signals', 'expertise_signals', 'authority_signals', 'trust_signals'].map(key => (
                      output[key]?.length > 0 && (
                        <div key={key}>
                          <h3 className="text-xs font-semibold text-[#64748b] uppercase tracking-wide mb-1">{key.replace(/_/g, ' ')}</h3>
                          <ul className="list-disc list-inside space-y-0.5">
                            {output[key].map((s: string, i: number) => <li key={i} className="text-sm text-[#f1f5f9]">{s}</li>)}
                          </ul>
                        </div>
                      )
                    ))}
                    {activeTab === 'content_pillars' && output.pillars?.map((p: any, i: number) => (
                      <div key={i} className="bg-[#0a0a0f] rounded-lg p-4">
                        <p className="font-medium text-indigo-400">{p.name}</p>
                        <p className="text-sm text-[#64748b] mt-1">{p.description}</p>
                        {p.buckets?.map((b: any, j: number) => (
                          <div key={j} className="mt-2 pl-3 border-l border-[#1e1e2e]">
                            <p className="text-xs font-medium text-[#f1f5f9]">{b.name}</p>
                            <p className="text-xs text-[#64748b]">{b.topics?.length ?? 0} topics</p>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </CheckpointGate>
            )}
          </>
        )}

        {allApproved && (
          <div
            onClick={() => router.push(`/projects/${params.id}/content`)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors"
          >
            Proceed to Content →
          </div>
        )}
      </div>

      <FeedbackPanel projectId={params.id} phase="strategy" />
    </div>
  )
}
