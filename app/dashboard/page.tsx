'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import NavBar from '@/components/NavBar'

const PHASE_COLORS: Record<string, string> = {
  form1: 'bg-[#64748b]/20 text-[#64748b]',
  execution_direction: 'bg-indigo-500/20 text-indigo-400',
  research: 'bg-blue-500/20 text-blue-400',
  strategy: 'bg-purple-500/20 text-purple-400',
  content: 'bg-amber-500/20 text-amber-400',
  form2: 'bg-orange-500/20 text-orange-400',
  monitoring: 'bg-emerald-500/20 text-emerald-400',
}

export default function DashboardPage() {
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/projects').then(r => r.json()).then(data => {
      setProjects(Array.isArray(data) ? data : [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-[#f1f5f9]">Projects</h1>
          <Link href="/projects/new" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors">
            + New Project
          </Link>
        </div>

        {loading ? (
          <div className="text-[#64748b] text-center py-20">Loading...</div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[#64748b] mb-6">No projects yet</p>
            <Link href="/projects/new" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors">
              Create Project
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map(p => (
              <Link key={p.id} href={`/projects/${p.id}`} className="block bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5 hover:border-indigo-500/40 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-[#f1f5f9] text-lg">{p.name}</h3>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] mt-1.5 flex-shrink-0" title="Healthy" />
                </div>
                <p className="text-[#64748b] font-mono text-sm mb-3">{p.domain}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  {p.industry && (
                    <span className="text-xs px-2 py-1 bg-[#1a1a28] rounded-full text-[#64748b]">{p.industry}</span>
                  )}
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${PHASE_COLORS[p.current_phase] ?? 'bg-[#1a1a28] text-[#64748b]'}`}>
                    {p.current_phase?.replace(/_/g, ' ')}
                  </span>
                </div>
                <p className="text-xs text-[#64748b] mt-3">
                  {new Date(p.updated_at).toLocaleDateString()}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
