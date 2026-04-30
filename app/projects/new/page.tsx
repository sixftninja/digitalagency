'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import NavBar from '@/components/NavBar'

function Field({ label, children, note }: { label: string; children: React.ReactNode; note?: string }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-[#f1f5f9]">{label}</label>
      {children}
      {note && <p className="text-xs text-[#64748b]">{note}</p>}
    </div>
  )
}

function Input({ value, onChange, placeholder, type = 'text' }: { value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2.5 text-sm text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
    />
  )
}

function Textarea({ value, onChange, placeholder, rows = 3 }: { value: string; onChange: (v: string) => void; placeholder?: string; rows?: number }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2.5 text-sm text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-indigo-500 resize-none"
    />
  )
}

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2.5 text-sm text-[#f1f5f9] focus:outline-none focus:border-indigo-500"
    >
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  )
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-[#f1f5f9]">{label}</span>
      <div
        onClick={() => onChange(!checked)}
        className={`w-10 h-5 rounded-full cursor-pointer transition-colors ${checked ? 'bg-indigo-600' : 'bg-[#1a1a28]'}`}
      >
        <div className={`w-5 h-5 rounded-full bg-white transform transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
      </div>
    </div>
  )
}

function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <div className="flex items-center gap-2 cursor-pointer" onClick={() => onChange(!checked)}>
      <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 ${checked ? 'bg-indigo-600 border-indigo-600' : 'border-[#1e1e2e]'}`}>
        {checked && <span className="text-white text-xs">✓</span>}
      </div>
      <span className="text-sm text-[#f1f5f9]">{label}</span>
    </div>
  )
}

function SectionHeader({ title }: { title: string }) {
  return <h2 className="text-base font-bold text-[#f1f5f9] pt-4 pb-2 border-b border-[#1e1e2e]">{title}</h2>
}

export default function NewProjectPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const [name, setName] = useState('')
  const [domain, setDomain] = useState('')
  const [industry, setIndustry] = useState('')
  const [businessModel, setBusinessModel] = useState('B2B')
  const [geography, setGeography] = useState('')
  const [language, setLanguage] = useState('English')

  const [businessObjectives, setBusinessObjectives] = useState<Record<string, boolean>>({
    'Traffic Growth': false, 'Keyword Rankings': false, 'Lead Generation': false,
    'DA Growth': false, 'Brand Awareness': false, 'E-commerce Sales': false,
  })

  const [trafficTarget3_6, setTrafficTarget3_6] = useState('')
  const [trafficTarget6_12, setTrafficTarget6_12] = useState('')
  const [keywordsTop10Target, setKeywordsTop10Target] = useState('')
  const [priorityPages, setPriorityPages] = useState('')

  const [audiencePersona, setAudiencePersona] = useState('')
  const [searchIntents, setSearchIntents] = useState<Record<string, boolean>>({ Informational: false, Transactional: false, Navigational: false })
  const [painPoints, setPainPoints] = useState('')

  const [directComp1, setDirectComp1] = useState('')
  const [directComp2, setDirectComp2] = useState('')
  const [directComp3, setDirectComp3] = useState('')
  const [seoComp1, setSeoComp1] = useState('')
  const [seoComp2, setSeoComp2] = useState('')
  const [seoComp3, setSeoComp3] = useState('')
  const [compStrengths, setCompStrengths] = useState('')
  const [compWeaknesses, setCompWeaknesses] = useState('')
  const [contentGaps, setContentGaps] = useState('')

  const [domainAge, setDomainAge] = useState('')
  const [domainAuthority, setDomainAuthority] = useState('')
  const [indexedPages, setIndexedPages] = useState('')
  const [currentTraffic, setCurrentTraffic] = useState('')
  const [topPages, setTopPages] = useState('')
  const [hasBlog, setHasBlog] = useState(false)

  const [cms, setCms] = useState('')
  const [siteSpeed, setSiteSpeed] = useState('Unknown')
  const [mobileFriendly, setMobileFriendly] = useState('Unknown')
  const [coreWebVitals, setCoreWebVitals] = useState('Unknown')
  const [technicalIssues, setTechnicalIssues] = useState('')

  const [primaryKeywords, setPrimaryKeywords] = useState('')
  const [secondaryKeywords, setSecondaryKeywords] = useState('')
  const [longtailKeywords, setLongtailKeywords] = useState('')
  const [keywordDifficulty, setKeywordDifficulty] = useState('Mixed')
  const [searchVolume, setSearchVolume] = useState('')

  const [contentTypes, setContentTypes] = useState<Record<string, boolean>>({
    Blogs: false, 'Landing Pages': false, 'Product Pages': false, Guides: false, 'Case Studies': false,
  })
  const [publishFreq, setPublishFreq] = useState('')
  const [contentQuality, setContentQuality] = useState('Medium')
  const [contentGaps2, setContentGaps2] = useState('')

  const [backlinkStrength, setBacklinkStrength] = useState('Moderate')
  const [linkTypes, setLinkTypes] = useState<Record<string, boolean>>({ 'Guest Posts': false, 'Directory Listings': false, 'PR Links': false })
  const [monthlyLinkTarget, setMonthlyLinkTarget] = useState('')

  const [gbpStatus, setGbpStatus] = useState('Not Set Up')
  const [numLocations, setNumLocations] = useState('')
  const [localKeywords, setLocalKeywords] = useState('')

  const [gaConnected, setGaConnected] = useState(false)
  const [gscConnected, setGscConnected] = useState(false)
  const [ahrefsAccess, setAhrefsAccess] = useState(false)
  const [budgetLimit, setBudgetLimit] = useState('')

  const isLocalSeo = geography && !['global', 'worldwide', 'Global', 'Worldwide'].includes(geography)

  const submit = async (navigate: boolean) => {
    if (!name || !domain) { setError('Project name and domain are required'); return }
    setSaving(true)
    setError('')
    try {
      const r1 = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, domain, industry, geography, language, business_model: businessModel }),
      })
      const { project_id } = await r1.json()

      await fetch(`/api/projects/${project_id}/form1`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          business_objectives: Object.keys(businessObjectives).filter(k => businessObjectives[k]),
          seo_targets: { traffic_3_6: trafficTarget3_6, traffic_6_12: trafficTarget6_12, keywords_top10: keywordsTop10Target, priority_pages: priorityPages },
          audience: { persona: audiencePersona, intents: Object.keys(searchIntents).filter(k => searchIntents[k]), pain_points: painPoints },
          competitors: {
            direct: [directComp1, directComp2, directComp3].filter(Boolean),
            seo: [seoComp1, seoComp2, seoComp3].filter(Boolean),
            strengths: compStrengths, weaknesses: compWeaknesses, gaps: contentGaps,
          },
          domain_analysis: { age: domainAge, authority: domainAuthority, indexed_pages: indexedPages, current_traffic: currentTraffic, top_pages: topPages, has_blog: hasBlog },
          technical_snapshot: { cms, site_speed: siteSpeed, mobile_friendly: mobileFriendly, core_web_vitals: coreWebVitals, issues: technicalIssues },
          keyword_summary: { primary: primaryKeywords, secondary: secondaryKeywords, longtail: longtailKeywords, difficulty: keywordDifficulty, volume_range: searchVolume },
          content_strategy: { types: Object.keys(contentTypes).filter(k => contentTypes[k]), publish_freq: publishFreq, quality: contentQuality, gaps: contentGaps2 },
          backlink_strategy: { strength: backlinkStrength, link_types: Object.keys(linkTypes).filter(k => linkTypes[k]), monthly_target: monthlyLinkTarget },
          local_seo: isLocalSeo ? { gbp_status: gbpStatus, num_locations: numLocations, local_keywords: localKeywords } : null,
          tools_access: { google_analytics: gaConnected, google_search_console: gscConnected, ahrefs: ahrefsAccess },
          budget_limit: budgetLimit,
        }),
      })

      if (navigate) router.push(`/projects/${project_id}/execution-direction`)
    } catch (e: any) {
      setError(e.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-8">New Project</h1>
        {error && <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">{error}</div>}

        <div className="space-y-6">
          <SectionHeader title="Project Overview" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Project Name *"><Input value={name} onChange={setName} placeholder="My SEO Project" /></Field>
            <Field label="Website URL *"><Input value={domain} onChange={setDomain} placeholder="https://example.com" /></Field>
            <Field label="Industry / Category"><Input value={industry} onChange={setIndustry} placeholder="e.g. E-commerce, SaaS" /></Field>
            <Field label="Business Model">
              <Select value={businessModel} onChange={setBusinessModel} options={['B2B', 'B2C', 'Marketplace', 'Other']} />
            </Field>
            <Field label="Target Geography"><Input value={geography} onChange={setGeography} placeholder="e.g. UK, Global" /></Field>
            <Field label="Primary Language"><Input value={language} onChange={setLanguage} placeholder="English" /></Field>
          </div>

          <SectionHeader title="Business Objectives" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {Object.keys(businessObjectives).map(k => (
              <Checkbox key={k} checked={businessObjectives[k]} onChange={v => setBusinessObjectives(p => ({ ...p, [k]: v }))} label={k} />
            ))}
          </div>

          <SectionHeader title="SEO Targets" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Monthly Organic Traffic (3-6 months)"><Input type="number" value={trafficTarget3_6} onChange={setTrafficTarget3_6} placeholder="5000" /></Field>
            <Field label="Monthly Organic Traffic (6-12 months)"><Input type="number" value={trafficTarget6_12} onChange={setTrafficTarget6_12} placeholder="10000" /></Field>
            <Field label="Target Keywords in Top 10"><Input type="number" value={keywordsTop10Target} onChange={setKeywordsTop10Target} placeholder="20" /></Field>
          </div>
          <Field label="Priority Pages for Ranking"><Textarea value={priorityPages} onChange={setPriorityPages} placeholder="List the pages you want to rank" /></Field>

          <SectionHeader title="Target Audience" />
          <Field label="Primary Audience Persona"><Textarea value={audiencePersona} onChange={setAudiencePersona} placeholder="Who is your ideal customer?" /></Field>
          <div>
            <label className="text-sm font-medium text-[#f1f5f9] mb-2 block">Search Intent Types</label>
            <div className="flex gap-4">
              {Object.keys(searchIntents).map(k => (
                <Checkbox key={k} checked={searchIntents[k]} onChange={v => setSearchIntents(p => ({ ...p, [k]: v }))} label={k} />
              ))}
            </div>
          </div>
          <Field label="Key Pain Points"><Textarea value={painPoints} onChange={setPainPoints} placeholder="What problems does your audience face?" /></Field>

          <SectionHeader title="Competitor Research" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Field label="Direct Competitor 1"><Input value={directComp1} onChange={setDirectComp1} placeholder="competitor.com" /></Field>
            <Field label="Direct Competitor 2"><Input value={directComp2} onChange={setDirectComp2} placeholder="competitor2.com" /></Field>
            <Field label="Direct Competitor 3"><Input value={directComp3} onChange={setDirectComp3} placeholder="competitor3.com" /></Field>
            <Field label="SEO Competitor 1"><Input value={seoComp1} onChange={setSeoComp1} placeholder="seo-comp.com" /></Field>
            <Field label="SEO Competitor 2"><Input value={seoComp2} onChange={setSeoComp2} placeholder="seo-comp2.com" /></Field>
            <Field label="SEO Competitor 3"><Input value={seoComp3} onChange={setSeoComp3} placeholder="seo-comp3.com" /></Field>
          </div>
          <Field label="Competitor Strengths"><Textarea value={compStrengths} onChange={setCompStrengths} placeholder="What are they doing well?" /></Field>
          <Field label="Competitor Weaknesses"><Textarea value={compWeaknesses} onChange={setCompWeaknesses} placeholder="Where do they fall short?" /></Field>
          <Field label="Content Gaps Identified"><Textarea value={contentGaps} onChange={setContentGaps} placeholder="Topics they're missing" /></Field>

          <SectionHeader title="Domain & Website Analysis" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Domain Age Approx"><Input value={domainAge} onChange={setDomainAge} placeholder="e.g. 5 years" /></Field>
            <Field label="Domain Authority (if known)"><Input type="number" value={domainAuthority} onChange={setDomainAuthority} placeholder="e.g. 35" /></Field>
            <Field label="Total Indexed Pages"><Input type="number" value={indexedPages} onChange={setIndexedPages} placeholder="e.g. 500" /></Field>
            <Field label="Current Monthly Organic Traffic"><Input type="number" value={currentTraffic} onChange={setCurrentTraffic} placeholder="e.g. 2000" /></Field>
          </div>
          <Field label="Top Performing Pages"><Textarea value={topPages} onChange={setTopPages} placeholder="List your best pages" /></Field>
          <Toggle checked={hasBlog} onChange={setHasBlog} label="Has Blog Section?" />

          <SectionHeader title="Technical SEO Snapshot" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Platform / CMS"><Input value={cms} onChange={setCms} placeholder="e.g. WordPress, Shopify" /></Field>
            <Field label="Site Speed Status"><Select value={siteSpeed} onChange={setSiteSpeed} options={['Fast', 'Average', 'Slow', 'Unknown']} /></Field>
            <Field label="Mobile Friendliness"><Select value={mobileFriendly} onChange={setMobileFriendly} options={['Good', 'Needs Work', 'Unknown']} /></Field>
            <Field label="Core Web Vitals Status"><Select value={coreWebVitals} onChange={setCoreWebVitals} options={['Passing', 'Failing', 'Unknown']} /></Field>
          </div>
          <Field label="Known Technical Issues"><Textarea value={technicalIssues} onChange={setTechnicalIssues} placeholder="Crawl errors, broken links, etc." /></Field>

          <SectionHeader title="Keyword Research Summary" />
          <Field label="Primary Keywords"><Textarea value={primaryKeywords} onChange={setPrimaryKeywords} placeholder="Your most important keywords" /></Field>
          <Field label="Secondary Keywords"><Textarea value={secondaryKeywords} onChange={setSecondaryKeywords} placeholder="Supporting keywords" /></Field>
          <Field label="Long-tail Opportunities"><Textarea value={longtailKeywords} onChange={setLongtailKeywords} placeholder="Long-tail keyword ideas" /></Field>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Keyword Difficulty Range"><Select value={keywordDifficulty} onChange={setKeywordDifficulty} options={['Low', 'Mixed', 'High']} /></Field>
            <Field label="Approximate Search Volume Range"><Input value={searchVolume} onChange={setSearchVolume} placeholder="e.g. 100-10,000/mo" /></Field>
          </div>

          <SectionHeader title="Content Strategy" />
          <div>
            <label className="text-sm font-medium text-[#f1f5f9] mb-2 block">Content Types Planned</label>
            <div className="flex flex-wrap gap-4">
              {Object.keys(contentTypes).map(k => (
                <Checkbox key={k} checked={contentTypes[k]} onChange={v => setContentTypes(p => ({ ...p, [k]: v }))} label={k} />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Publishing Frequency per month"><Input type="number" value={publishFreq} onChange={setPublishFreq} placeholder="e.g. 8" /></Field>
            <Field label="Existing Content Quality"><Select value={contentQuality} onChange={setContentQuality} options={['Low', 'Medium', 'High']} /></Field>
          </div>
          <Field label="Content Gaps"><Textarea value={contentGaps2} onChange={setContentGaps2} placeholder="Topics you haven't covered yet" /></Field>

          <SectionHeader title="Backlink Strategy" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Current Backlink Profile Strength"><Select value={backlinkStrength} onChange={setBacklinkStrength} options={['Weak', 'Moderate', 'Strong']} /></Field>
            <Field label="Monthly Link Building Target"><Input type="number" value={monthlyLinkTarget} onChange={setMonthlyLinkTarget} placeholder="e.g. 10" /></Field>
          </div>
          <div>
            <label className="text-sm font-medium text-[#f1f5f9] mb-2 block">Target Link Types</label>
            <div className="flex flex-wrap gap-4">
              {Object.keys(linkTypes).map(k => (
                <Checkbox key={k} checked={linkTypes[k]} onChange={v => setLinkTypes(p => ({ ...p, [k]: v }))} label={k} />
              ))}
            </div>
          </div>

          {isLocalSeo && (
            <>
              <SectionHeader title="Local SEO" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Google Business Profile Status"><Select value={gbpStatus} onChange={setGbpStatus} options={['Active', 'Inactive', 'Not Set Up']} /></Field>
                <Field label="Number of Locations"><Input type="number" value={numLocations} onChange={setNumLocations} placeholder="1" /></Field>
              </div>
              <Field label="Local Keywords Targeted"><Textarea value={localKeywords} onChange={setLocalKeywords} placeholder="Location-based keywords" /></Field>
            </>
          )}

          <SectionHeader title="Tools & Access" />
          <Toggle checked={gaConnected} onChange={setGaConnected} label="Google Analytics Connected" />
          <Toggle checked={gscConnected} onChange={setGscConnected} label="Google Search Console Connected" />
          <Toggle checked={ahrefsAccess} onChange={setAhrefsAccess} label="Ahrefs Access" />

          <SectionHeader title="Budget" />
          <Field label="Budget Limit"><Input value={budgetLimit} onChange={setBudgetLimit} placeholder="e.g. $2,000/month" /></Field>

          <div className="flex gap-4 pt-6 border-t border-[#1e1e2e]">
            <div
              onClick={!saving ? () => submit(false) : undefined}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors ${saving ? 'bg-[#1a1a28] text-[#64748b]' : 'bg-[#1a1a28] hover:bg-[#2a2a3a] text-[#f1f5f9]'}`}
            >
              Save Draft
            </div>
            <div
              onClick={!saving ? () => submit(true) : undefined}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors ${saving ? 'bg-indigo-800 text-indigo-400' : 'bg-indigo-600 hover:bg-indigo-500 text-white'}`}
            >
              {saving ? 'Creating...' : 'Create Project & Generate Execution Direction →'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
