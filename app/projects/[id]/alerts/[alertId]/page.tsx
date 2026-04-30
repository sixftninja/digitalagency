'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import NavBar from '@/components/NavBar'
import { mockMonitoringData } from '@/lib/mock-data'

export default function AlertDetailPage({ params }: { params: { id: string; alertId: string } }) {
  const router = useRouter()
  const [overrideMode, setOverrideMode] = useState(false)
  const [overrideText, setOverrideText] = useState('')
  const [actioned, setActioned] = useState(false)

  const alert = mockMonitoringData.alerts.find(a => a.id === params.alertId)

  if (!alert) return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar />
      <div className="max-w-2xl mx-auto px-6 py-8 text-[#64748b]">Alert not found</div>
    </div>
  )

  const SEVERITY_COLORS: Record<string, string> = {
    critical: 'bg-red-500/20 text-red-400 border-red-500/30',
    warning: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    info: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar />
      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <div onClick={() => router.back()} className="text-[#64748b] hover:text-[#f1f5f9] cursor-pointer text-sm">← Back</div>
        </div>

        <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-[#64748b] uppercase tracking-wide mb-1">{alert.type.replace(/_/g, ' ')}</p>
              <h1 className="text-lg font-semibold text-[#f1f5f9]">{alert.message}</h1>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border font-medium ${SEVERITY_COLORS[alert.severity] ?? 'bg-[#1a1a28] text-[#64748b]'}`}>
              {alert.severity}
            </span>
          </div>
          <p className="text-sm text-[#64748b]">Triggered: {new Date(alert.triggered_at).toLocaleString()}</p>
        </div>

        <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6 space-y-3">
          <h2 className="font-semibold">Section 12 Analysis</h2>
          <div className="bg-[#0a0a0f] rounded-lg p-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-[#64748b]">Diagnosis</span>
              <span className="text-xs px-2 py-0.5 bg-amber-500/20 text-amber-400 rounded-full">medium confidence</span>
            </div>
            <p className="text-sm text-[#f1f5f9]">
              {alert.type === 'ranking_drop' && 'Keyword ranking volatility detected. May be related to algorithm update or competitor content improvements.'}
              {alert.type === 'traffic_spike' && 'Positive traffic anomaly. Likely caused by viral content or improved rankings on high-volume keywords.'}
              {alert.type === 'technical' && 'Core Web Vitals degradation. LCP above 4s threshold significantly impacts user experience and search rankings.'}
            </p>
            <div className="pt-2 border-t border-[#1e1e2e]">
              <p className="text-xs text-[#64748b] mb-1">Recommended Action</p>
              <p className="text-sm text-indigo-400">
                {alert.type === 'ranking_drop' && 'Review content quality and competitor gaps. Consider refreshing target pages.'}
                {alert.type === 'traffic_spike' && 'Identify traffic source and capitalize on momentum with related content.'}
                {alert.type === 'technical' && 'Audit image sizes, server response times, and third-party scripts immediately.'}
              </p>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className={`text-xs px-2 py-0.5 rounded-full ${alert.severity === 'critical' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'}`}>
                {alert.severity === 'critical' ? 'immediate' : 'this_week'}
              </span>
            </div>
          </div>
        </div>

        {!actioned && (
          <div className="flex flex-col gap-3">
            <div onClick={() => setActioned(true)} className="px-5 py-3 bg-[#10b981] hover:bg-emerald-400 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors text-center">
              Approve Action
            </div>
            {!overrideMode ? (
              <div onClick={() => setOverrideMode(true)} className="px-5 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors text-center">
                Override
              </div>
            ) : (
              <div className="space-y-2">
                <textarea
                  value={overrideText}
                  onChange={e => setOverrideText(e.target.value)}
                  placeholder="Describe your override action..."
                  rows={3}
                  className="w-full bg-[#0a0a0f] border border-amber-500/30 rounded-lg px-3 py-2.5 text-sm text-[#f1f5f9] placeholder-[#64748b] focus:outline-none resize-none"
                />
                <div className="flex gap-2">
                  <div onClick={() => { setActioned(true); setOverrideMode(false) }} className="flex-1 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-sm text-center cursor-pointer">Save Override</div>
                  <div onClick={() => setOverrideMode(false)} className="px-4 py-2 bg-[#1a1a28] text-[#64748b] rounded-lg text-sm cursor-pointer">Cancel</div>
                </div>
              </div>
            )}
            <div onClick={() => setActioned(true)} className="px-5 py-3 bg-[#1a1a28] hover:bg-[#2a2a3a] text-[#64748b] rounded-lg text-sm font-medium cursor-pointer transition-colors text-center">
              Dismiss
            </div>
          </div>
        )}

        {actioned && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-center text-emerald-400 text-sm font-medium">
            ✓ Alert actioned
          </div>
        )}
      </div>
    </div>
  )
}
