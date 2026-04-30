'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import NavBar from '@/components/NavBar'

interface Rule { condition: string; threshold: number; action: string }

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-[#f1f5f9]">{label}</span>
      <div onClick={() => onChange(!checked)} className={`w-10 h-5 rounded-full cursor-pointer transition-colors ${checked ? 'bg-indigo-600' : 'bg-[#1a1a28]'}`}>
        <div className={`w-5 h-5 rounded-full bg-white transform transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
      </div>
    </div>
  )
}

export default function Form2Page({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)

  const [primaryKpi, setPrimaryKpi] = useState('Organic Traffic')
  const [kpiWeekly, setKpiWeekly] = useState('')
  const [kpiBiweekly, setKpiBiweekly] = useState('')
  const [kpiMonthly, setKpiMonthly] = useState('')
  const [secondaryKpis, setSecondaryKpis] = useState<Record<string, boolean>>({ 'Bounce Rate': false, 'Pages/Session': false, 'Conversion Rate': false, 'Backlinks': false })
  const [reportWeekly, setReportWeekly] = useState(false)
  const [reportBiweekly, setReportBiweekly] = useState(false)
  const [reportMonthly, setReportMonthly] = useState(true)
  const [outputDashboard, setOutputDashboard] = useState(true)
  const [outputInsights, setOutputInsights] = useState(false)
  const [outputActionItems, setOutputActionItems] = useState(false)
  const [rules, setRules] = useState<Rule[]>([])
  const [contextNotes, setContextNotes] = useState('')

  const addRule = () => setRules(r => [...r, { condition: 'Traffic Drop', threshold: 20, action: 'Investigate and Report' }])
  const updateRule = (i: number, field: keyof Rule, value: string | number) => {
    setRules(r => r.map((rule, idx) => idx === i ? { ...rule, [field]: value } : rule))
  }
  const removeRule = (i: number) => setRules(r => r.filter((_, idx) => idx !== i))

  const save = async () => {
    setSaving(true)
    try {
      await fetch(`/api/projects/${params.id}/form2`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          primary_kpi: primaryKpi,
          kpi_targets: { weekly: kpiWeekly, biweekly: kpiBiweekly, monthly: kpiMonthly },
          secondary_kpis: Object.keys(secondaryKpis).filter(k => secondaryKpis[k]),
          reporting_config: { weekly: reportWeekly, biweekly: reportBiweekly, monthly: reportMonthly },
          output_format: { dashboard: outputDashboard, insights: outputInsights, action_items: outputActionItems },
          section12_rules: rules,
          context_notes: contextNotes,
        }),
      })
      router.push(`/projects/${params.id}/monitoring`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar />
      <div className="max-w-3xl mx-auto px-6 py-8 space-y-8">
        <h1 className="text-2xl font-bold">Configure Monitoring</h1>

        <div className="space-y-4">
          <h2 className="font-bold text-[#f1f5f9] border-b border-[#1e1e2e] pb-2">Primary KPI</h2>
          <div className="grid grid-cols-2 gap-3">
            {['Organic Traffic', 'Keyword Rankings', 'Leads', 'DA Position'].map(kpi => (
              <div key={kpi} onClick={() => setPrimaryKpi(kpi)} className={`p-3 rounded-lg border cursor-pointer text-sm font-medium ${primaryKpi === kpi ? 'border-indigo-500 bg-indigo-600/10 text-indigo-400' : 'border-[#1e1e2e] text-[#64748b] hover:text-[#f1f5f9]'}`}>{kpi}</div>
            ))}
          </div>

          <h2 className="font-bold text-[#f1f5f9] border-b border-[#1e1e2e] pb-2 pt-4">KPI Targets</h2>
          <div className="grid grid-cols-3 gap-4">
            {[['Weekly', kpiWeekly, setKpiWeekly], ['Bi-weekly', kpiBiweekly, setKpiBiweekly], ['Monthly', kpiMonthly, setKpiMonthly]].map(([label, val, setter]) => (
              <div key={label as string} className="space-y-1">
                <label className="text-sm text-[#64748b]">{label as string}</label>
                <input type="number" value={val as string} onChange={e => (setter as any)(e.target.value)} className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm text-[#f1f5f9] focus:outline-none focus:border-indigo-500" />
              </div>
            ))}
          </div>

          <h2 className="font-bold text-[#f1f5f9] border-b border-[#1e1e2e] pb-2 pt-4">Secondary KPIs</h2>
          <div className="grid grid-cols-2 gap-3">
            {Object.keys(secondaryKpis).map(k => (
              <div key={k} onClick={() => setSecondaryKpis(p => ({ ...p, [k]: !p[k] }))} className="flex items-center gap-2 cursor-pointer">
                <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${secondaryKpis[k] ? 'bg-indigo-600 border-indigo-600' : 'border-[#1e1e2e]'}`}>{secondaryKpis[k] && <span className="text-white text-xs">✓</span>}</div>
                <span className="text-sm text-[#f1f5f9]">{k}</span>
              </div>
            ))}
          </div>

          <h2 className="font-bold text-[#f1f5f9] border-b border-[#1e1e2e] pb-2 pt-4">Reporting Frequency</h2>
          <Toggle checked={reportWeekly} onChange={setReportWeekly} label="Weekly" />
          <Toggle checked={reportBiweekly} onChange={setReportBiweekly} label="Bi-Weekly" />
          <Toggle checked={reportMonthly} onChange={setReportMonthly} label="Monthly" />

          <h2 className="font-bold text-[#f1f5f9] border-b border-[#1e1e2e] pb-2 pt-4">Output Format</h2>
          <Toggle checked={outputDashboard} onChange={setOutputDashboard} label="Dashboard Summary" />
          <Toggle checked={outputInsights} onChange={setOutputInsights} label="Written Insights" />
          <Toggle checked={outputActionItems} onChange={setOutputActionItems} label="Action Items" />

          <h2 className="font-black text-[#f1f5f9] border-b border-[#1e1e2e] pb-2 pt-4 text-lg">Section 12 — Decision Rules</h2>
          <p className="text-sm text-[#64748b]">Define rules for automated decision-making based on performance thresholds.</p>

          <div className="space-y-3">
            {rules.map((rule, i) => (
              <div key={i} className="flex gap-3 items-center bg-[#12121a] border border-[#1e1e2e] rounded-lg p-3">
                <select value={rule.condition} onChange={e => updateRule(i, 'condition', e.target.value)} className="flex-1 bg-[#0a0a0f] border border-[#1e1e2e] rounded px-2 py-1.5 text-sm text-[#f1f5f9] focus:outline-none focus:border-indigo-500">
                  {['Traffic Drop', 'Ranking Drop', 'Conversion Drop', 'Traffic Up Conversions Flat'].map(o => <option key={o}>{o}</option>)}
                </select>
                <div className="flex items-center gap-1">
                  <input type="number" value={rule.threshold} onChange={e => updateRule(i, 'threshold', Number(e.target.value))} className="w-16 bg-[#0a0a0f] border border-[#1e1e2e] rounded px-2 py-1.5 text-sm text-[#f1f5f9] focus:outline-none" />
                  <span className="text-sm text-[#64748b]">%</span>
                </div>
                <select value={rule.action} onChange={e => updateRule(i, 'action', e.target.value)} className="flex-1 bg-[#0a0a0f] border border-[#1e1e2e] rounded px-2 py-1.5 text-sm text-[#f1f5f9] focus:outline-none focus:border-indigo-500">
                  {['Investigate and Report', 'Draft Recovery Plan', 'Flag for Human Review', 'Auto-Adjust Content Cadence'].map(o => <option key={o}>{o}</option>)}
                </select>
                <div onClick={() => removeRule(i)} className="w-6 h-6 flex items-center justify-center text-red-400 hover:text-red-300 cursor-pointer font-bold">×</div>
              </div>
            ))}
          </div>
          <div onClick={addRule} className="inline-flex px-4 py-2 bg-[#1a1a28] hover:bg-[#2a2a3a] text-[#64748b] rounded-lg text-sm cursor-pointer transition-colors">+ Add Rule</div>

          <h2 className="font-bold text-[#f1f5f9] border-b border-[#1e1e2e] pb-2 pt-4">LLM Context Notes</h2>
          <textarea
            value={contextNotes}
            onChange={e => setContextNotes(e.target.value)}
            rows={3}
            placeholder="Seasonality factors, active campaigns, external events..."
            className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2.5 text-sm text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-indigo-500 resize-none"
          />
        </div>

        <div
          onClick={!saving ? save : undefined}
          className={`inline-flex px-6 py-3 rounded-xl text-sm font-medium cursor-pointer transition-colors ${saving ? 'bg-indigo-800 text-indigo-400' : 'bg-indigo-600 hover:bg-indigo-500 text-white'}`}
        >
          {saving ? 'Saving...' : 'Save & Go to Monitoring →'}
        </div>
      </div>
    </div>
  )
}
