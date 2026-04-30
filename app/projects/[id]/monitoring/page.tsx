'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import NavBar from '@/components/NavBar'
import PhaseTimeline from '@/components/PhaseTimeline'
import FeedbackPanel from '@/components/FeedbackPanel'
import { mockMonitoringData } from '@/lib/mock-data'

const data = mockMonitoringData

function TrafficChart() {
  const values = data.organic_traffic.map(d => d.sessions)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const W = 600, H = 120, PAD = 10

  const points = values.map((v, i) => {
    const x = PAD + (i / (values.length - 1)) * (W - PAD * 2)
    const y = PAD + (1 - (v - min) / (max - min)) * (H - PAD * 2)
    return `${x},${y}`
  }).join(' ')

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-32" style={{ overflow: 'visible' }}>
      <polyline fill="none" stroke="#6366f1" strokeWidth="2" points={points} />
      {values.map((v, i) => {
        const x = PAD + (i / (values.length - 1)) * (W - PAD * 2)
        const y = PAD + (1 - (v - min) / (max - min)) * (H - PAD * 2)
        return <circle key={i} cx={x} cy={y} r="3" fill="#6366f1" />
      })}
      {data.organic_traffic.map((d, i) => {
        const x = PAD + (i / (values.length - 1)) * (W - PAD * 2)
        return <text key={i} x={x} y={H} textAnchor="middle" fill="#64748b" fontSize="9">{d.week}</text>
      })}
    </svg>
  )
}

export default function MonitoringPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<any>(null)
  const [section12Result, setSection12Result] = useState<any>(null)
  const [runningSection12, setRunningSection12] = useState(false)
  const router = useRouter()

  useEffect(() => {
    fetch(`/api/projects/${params.id}`).then(r => r.json()).then(setProject)
  }, [params.id])

  const runSection12 = async () => {
    setRunningSection12(true)
    try {
      const r = await fetch(`/api/agent/${params.id}/section12`, { method: 'POST' })
      const d = await r.json()
      setSection12Result(d.output)
    } finally {
      setRunningSection12(false)
    }
  }

  if (!project) return <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-[#64748b]">Loading...</div>

  const hasForm2 = !!project.form2
  const kpi = data.kpi_summary

  const SEVERITY_DOT: Record<string, string> = {
    critical: 'bg-red-500', warning: 'bg-amber-500', info: 'bg-blue-500'
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar projectName={project.name} />
      <PhaseTimeline currentPhase="monitoring" />

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <h1 className="text-2xl font-bold">Monitoring</h1>

        {!hasForm2 ? (
          <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-8 text-center">
            <p className="text-[#64748b] mb-4">Configure monitoring to unlock your dashboard</p>
            <div onClick={() => router.push(`/projects/${params.id}/form2`)} className="inline-flex px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors">Configure Monitoring →</div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Organic Sessions', value: kpi.organic_sessions_this_month, target: kpi.organic_sessions_target },
                { label: 'Keywords Top 10', value: kpi.keywords_top_10, target: kpi.keywords_top_10_target },
                { label: 'Domain Authority', value: kpi.domain_authority, target: null },
                { label: 'Leads This Month', value: kpi.leads_this_month, target: null },
              ].map(card => (
                <div key={card.label} className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-4">
                  <p className="text-xs text-[#64748b] mb-1">{card.label}</p>
                  <p className="text-2xl font-bold text-[#f1f5f9]">{card.value.toLocaleString()}</p>
                  {card.target && (
                    <p className={`text-xs mt-1 ${card.value >= card.target ? 'text-emerald-400' : 'text-amber-400'}`}>
                      Target: {card.target.toLocaleString()} ({Math.round(card.value / card.target * 100)}%)
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5">
              <h2 className="font-semibold mb-4">Organic Traffic — 12 Weeks</h2>
              <TrafficChart />
            </div>

            <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl overflow-hidden">
              <div className="px-5 py-3 border-b border-[#1e1e2e] font-semibold">Keyword Rankings</div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-[#64748b] text-xs border-b border-[#1e1e2e]">
                    <th className="text-left px-5 py-2">Keyword</th>
                    <th className="text-center px-4 py-2">Current</th>
                    <th className="text-center px-4 py-2">Movement</th>
                    <th className="text-center px-4 py-2">Target</th>
                  </tr>
                </thead>
                <tbody>
                  {data.keyword_rankings.map((kw, i) => {
                    const diff = kw.previous - kw.current
                    return (
                      <tr key={i} className="border-b border-[#1e1e2e]/50">
                        <td className="px-5 py-2.5 font-mono text-xs">{kw.keyword}</td>
                        <td className="px-4 py-2.5 text-center font-medium">{kw.current}</td>
                        <td className="px-4 py-2.5 text-center">
                          <span className={`text-xs font-medium ${diff > 0 ? 'text-emerald-400' : diff < 0 ? 'text-red-400' : 'text-[#64748b]'}`}>
                            {diff > 0 ? `↑${diff}` : diff < 0 ? `↓${Math.abs(diff)}` : '—'}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-center text-[#64748b]">{kw.target}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5 space-y-3">
              <h2 className="font-semibold">Alerts</h2>
              {data.alerts.map(alert => (
                <div key={alert.id} className="flex items-start justify-between gap-4 py-2">
                  <div className="flex items-start gap-3">
                    <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${SEVERITY_DOT[alert.severity] ?? 'bg-[#64748b]'}`} />
                    <div>
                      <p className="text-sm text-[#f1f5f9]">{alert.message}</p>
                      <p className="text-xs text-[#64748b] mt-0.5">{new Date(alert.triggered_at).toLocaleString()}</p>
                    </div>
                  </div>
                  <div onClick={() => router.push(`/projects/${params.id}/alerts/${alert.id}`)} className="text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer flex-shrink-0">View Detail →</div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#1e1e2e] pt-6">
              <div
                onClick={!runningSection12 ? runSection12 : undefined}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors ${runningSection12 ? 'bg-[#1a1a28] text-[#64748b]' : 'bg-indigo-600 hover:bg-indigo-500 text-white'}`}
              >
                {runningSection12 ? 'Running...' : 'Run Section 12 Evaluation'}
              </div>

              {section12Result && (
                <div className="mt-4 bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-medium px-2 py-1 rounded-full ${section12Result.overall_health === 'good' ? 'bg-emerald-500/20 text-emerald-400' : section12Result.overall_health === 'warning' ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-400'}`}>
                      {section12Result.overall_health}
                    </span>
                    <p className="text-sm text-[#f1f5f9]">{section12Result.summary}</p>
                  </div>
                  {section12Result.triggered_rules?.map((rule: any, i: number) => (
                    <div key={i} className="bg-[#0a0a0f] rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{rule.rule_condition}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${rule.urgency === 'immediate' ? 'bg-red-500/20 text-red-400' : rule.urgency === 'this_week' ? 'bg-amber-500/20 text-amber-400' : 'bg-[#1a1a28] text-[#64748b]'}`}>
                          {rule.urgency}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748b] mt-1">{rule.diagnosis}</p>
                      <p className="text-xs text-indigo-400 mt-1">→ {rule.recommended_action}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      <FeedbackPanel projectId={params.id} phase="monitoring" />
    </div>
  )
}
