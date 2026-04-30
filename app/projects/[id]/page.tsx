'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import NavBar from '@/components/NavBar'
import PhaseTimeline from '@/components/PhaseTimeline'
import FeedbackPanel from '@/components/FeedbackPanel'

export default function ProjectPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    fetch(`/api/projects/${params.id}`).then(r => r.json()).then(setProject)
  }, [params.id])

  if (!project) return <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-[#64748b]">Loading...</div>

  const pendingCheckpoints = (project.checkpoints ?? []).filter((c: any) => c.status === 'pending')
  const recentActivity = [
    ...(project.checkpoints ?? []).map((c: any) => ({ ...c, _type: 'checkpoint' })),
    ...(project.feedback_thread ?? []).map((f: any) => ({ ...f, _type: 'feedback' })),
  ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 10)

  const phaseRoutes: Record<string, string> = {
    execution_direction: `/projects/${params.id}/execution-direction`,
    research: `/projects/${params.id}/research`,
    strategy: `/projects/${params.id}/strategy`,
    content: `/projects/${params.id}/content`,
    form2: `/projects/${params.id}/form2`,
    monitoring: `/projects/${params.id}/monitoring`,
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar projectName={project.name} />
      <PhaseTimeline currentPhase={project.current_phase} />

      <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold">Pending Actions</h2>
          {pendingCheckpoints.length === 0 ? (
            <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6 text-[#64748b] text-sm">No pending actions</div>
          ) : (
            pendingCheckpoints.map((cp: any) => (
              <div key={cp.id} className="bg-[#12121a] border border-amber-500/30 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#f1f5f9]">{cp.step_name.replace(/_/g, ' ')}</p>
                  <p className="text-xs text-[#64748b]">{new Date(cp.created_at).toLocaleString()}</p>
                </div>
                <div
                  onClick={() => router.push(phaseRoutes[cp.step_name.includes('research') || cp.step_name.includes('audit') || cp.step_name.includes('keyword') ? 'research' : cp.step_name.includes('eeat') || cp.step_name.includes('pillar') ? 'strategy' : cp.step_name] ?? `/projects/${params.id}`)}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-sm cursor-pointer transition-colors"
                >
                  Review
                </div>
              </div>
            ))
          )}

          <div className="pt-4">
            <h2 className="text-lg font-semibold mb-4">Continue</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {Object.entries(phaseRoutes).map(([phase, route]) => (
                <div
                  key={phase}
                  onClick={() => router.push(route)}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors text-sm font-medium ${
                    project.current_phase === phase
                      ? 'border-indigo-500/50 bg-indigo-600/10 text-indigo-400'
                      : 'border-[#1e1e2e] bg-[#12121a] text-[#64748b] hover:text-[#f1f5f9]'
                  }`}
                >
                  {phase.replace(/_/g, ' ')}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
          <div className="space-y-2">
            {recentActivity.map((item: any, i) => (
              <div key={i} className="bg-[#12121a] border border-[#1e1e2e] rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-1.5 py-0.5 rounded ${item._type === 'checkpoint' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                    {item._type}
                  </span>
                  <span className="text-xs text-[#64748b]">{item.step_name?.replace(/_/g, ' ') ?? item.phase}</span>
                </div>
                {item._type === 'feedback' && <p className="text-xs text-[#f1f5f9] mt-1 truncate">{item.content}</p>}
                <p className="text-xs text-[#64748b] mt-1">{new Date(item.created_at).toLocaleString()}</p>
              </div>
            ))}
            {recentActivity.length === 0 && <p className="text-[#64748b] text-sm">No activity yet</p>}
          </div>
        </div>
      </div>

      <FeedbackPanel projectId={params.id} phase="overview" />
    </div>
  )
}
