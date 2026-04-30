import { getDb, getProject, getForm1, getForm2, getCheckpoint, getFeedback } from './db'

export type ProjectContext = {
  project_id: string
  project_name: string
  domain: string
  industry: string
  form1: {
    business_objectives: string[]
    seo_targets: Record<string, any>
    audience: Record<string, any>
    competitors: { direct: string[], seo: string[] }
    domain_analysis: Record<string, any>
    technical_snapshot: Record<string, any>
    keyword_summary: Record<string, any>
    content_strategy: Record<string, any>
    backlink_strategy: Record<string, any>
    local_seo: Record<string, any> | null
    tools_access: Record<string, any>
    budget_limit: string
  }
  form2: {
    primary_kpi: string
    kpi_targets: Record<string, any>
    secondary_kpis: string[]
    section12_rules: Array<{
      condition: string
      threshold: number
      action: string
    }>
  } | null
  phases: {
    research: {
      competitor: any
      audit: any
      keywords: any
      status: 'pending' | 'running' | 'complete' | 'approved'
    }
    strategy: {
      eeat: any
      pillars: any
      delivery_plan: any
      brand_direction: string
      status: 'pending' | 'running' | 'complete' | 'approved'
    }
    content: {
      pieces: any[]
      status: 'pending' | 'running' | 'complete'
    }
    monitoring: {
      kpis: any
      alerts: any[]
      data: any
    }
  }
  execution_direction: {
    draft: string
    approved: boolean
    feedback: any[]
  }
  feedback_thread: Array<{
    phase: string
    author: string
    content: string
    created_at: string
  }>
}

function safeParse(val: string | null | undefined, fallback: any = {}) {
  if (!val) return fallback
  try { return JSON.parse(val) } catch { return fallback }
}

export function buildContext(projectId: string): ProjectContext {
  const project = getProject(projectId)
  if (!project) throw new Error(`Project ${projectId} not found`)

  const form1 = getForm1(projectId)
  const form2 = getForm2(projectId)
  const feedback = getFeedback(projectId)

  const competitorCp = getCheckpoint(projectId, 'competitor_research')
  const auditCp = getCheckpoint(projectId, 'website_audit')
  const keywordCp = getCheckpoint(projectId, 'keyword_research')
  const eeatCp = getCheckpoint(projectId, 'eeat_plan')
  const pillarsCp = getCheckpoint(projectId, 'content_pillars')
  const execDirCp = getCheckpoint(projectId, 'execution_direction')

  const researchStatus = (() => {
    if (!competitorCp && !auditCp && !keywordCp) return 'pending'
    if (keywordCp?.status === 'approved') return 'approved'
    return 'complete'
  })()

  const strategyStatus = (() => {
    if (!eeatCp && !pillarsCp) return 'pending'
    if (pillarsCp?.status === 'approved') return 'approved'
    return 'complete'
  })()

  const contentPieces = getDb().prepare('SELECT * FROM content_pieces WHERE project_id = ?').all(projectId) as any[]

  return {
    project_id: projectId,
    project_name: project.name,
    domain: project.domain,
    industry: project.industry ?? '',
    form1: {
      business_objectives: safeParse(form1?.business_objectives, []),
      seo_targets: safeParse(form1?.seo_targets),
      audience: safeParse(form1?.audience),
      competitors: safeParse(form1?.competitors, { direct: [], seo: [] }),
      domain_analysis: safeParse(form1?.domain_analysis),
      technical_snapshot: safeParse(form1?.technical_snapshot),
      keyword_summary: safeParse(form1?.keyword_summary),
      content_strategy: safeParse(form1?.content_strategy),
      backlink_strategy: safeParse(form1?.backlink_strategy),
      local_seo: safeParse(form1?.local_seo, null),
      tools_access: safeParse(form1?.tools_access),
      budget_limit: form1?.budget_limit ?? '',
    },
    form2: form2 ? {
      primary_kpi: form2.primary_kpi ?? '',
      kpi_targets: safeParse(form2.kpi_targets),
      secondary_kpis: safeParse(form2.secondary_kpis, []),
      section12_rules: safeParse(form2.section12_rules, []),
    } : null,
    phases: {
      research: {
        competitor: safeParse(competitorCp?.agent_output, null),
        audit: safeParse(auditCp?.agent_output, null),
        keywords: safeParse(keywordCp?.agent_output, null),
        status: researchStatus as any,
      },
      strategy: {
        eeat: safeParse(eeatCp?.agent_output, null),
        pillars: safeParse(pillarsCp?.agent_output, null),
        delivery_plan: null,
        brand_direction: form1?.brand_direction ?? '',
        status: strategyStatus as any,
      },
      content: {
        pieces: contentPieces,
        status: contentPieces.length > 0 ? 'complete' : 'pending',
      },
      monitoring: {
        kpis: safeParse(form2?.kpi_targets, null),
        alerts: [],
        data: null,
      },
    },
    execution_direction: {
      draft: execDirCp?.agent_output ?? '',
      approved: execDirCp?.status === 'approved',
      feedback: [],
    },
    feedback_thread: feedback,
  }
}

export function contextSlice(context: ProjectContext, stepName: string): Record<string, any> {
  const slices: Record<string, (ctx: ProjectContext) => Record<string, any>> = {
    execution_direction: (ctx) => ({
      project_name: ctx.project_name,
      domain: ctx.domain,
      industry: ctx.industry,
      business_objectives: ctx.form1.business_objectives,
      seo_targets: ctx.form1.seo_targets,
      audience: ctx.form1.audience,
      competitors: ctx.form1.competitors,
      keyword_summary: ctx.form1.keyword_summary,
      content_strategy: ctx.form1.content_strategy,
      budget_limit: ctx.form1.budget_limit,
    }),
    competitor_research: (ctx) => ({
      domain: ctx.domain,
      industry: ctx.industry,
      direct_competitors: ctx.form1.competitors.direct,
      seo_competitors: ctx.form1.competitors.seo,
      audience: ctx.form1.audience,
    }),
    website_audit: (ctx) => ({
      domain: ctx.domain,
      technical_snapshot: ctx.form1.technical_snapshot,
      domain_analysis: ctx.form1.domain_analysis,
    }),
    keyword_research: (ctx) => ({
      domain: ctx.domain,
      industry: ctx.industry,
      keyword_summary: ctx.form1.keyword_summary,
      audience: ctx.form1.audience,
      seo_targets: ctx.form1.seo_targets,
      competitor_findings: ctx.phases.research.competitor,
    }),
    eeat_plan: (ctx) => ({
      domain: ctx.domain,
      industry: ctx.industry,
      keyword_findings: ctx.phases.research.keywords,
      brand_direction: ctx.phases.strategy.brand_direction,
      audience: ctx.form1.audience,
    }),
    content_pillars: (ctx) => ({
      eeat_plan: ctx.phases.strategy.eeat,
      keyword_findings: ctx.phases.research.keywords,
      brand_direction: ctx.phases.strategy.brand_direction,
      content_strategy: ctx.form1.content_strategy,
    }),
    content_draft: (ctx) => ({
      domain: ctx.domain,
      industry: ctx.industry,
      brand_direction: ctx.phases.strategy.brand_direction,
      eeat_plan: ctx.phases.strategy.eeat,
      audience: ctx.form1.audience,
    }),
    section12_evaluation: (ctx) => ({
      section12_rules: ctx.form2?.section12_rules ?? [],
      monitoring_data: ctx.phases.monitoring.data,
    }),
  }
  return slices[stepName]?.(context) ?? {}
}
