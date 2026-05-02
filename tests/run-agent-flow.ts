// Full agent flow test — makes real Claude API calls.
// Estimated runtime: 8–15 minutes. Costs real API credits.
// Must have: npm run dev running + DB seeded with seed-byke.ts

const BASE = 'http://localhost:3000'
const PROJECT_ID = 'byke-test-project-001'
const FROM_STEP = parseInt(process.env.FROM_STEP ?? '1', 10)

interface StepResult {
  num: number
  name: string
  pass: boolean
  detail: string
  ms: number
}

const results: StepResult[] = []
const suiteStart = Date.now()

function fmt(ms: number): string {
  if (ms < 1000) return `${ms}ms`
  return `${(ms / 1000).toFixed(1)}s`
}

async function fetchJSON(
  method: string,
  path: string,
  body?: object,
  timeoutMs = 30000
): Promise<{ status: number; json: any; ms: number }> {
  const start = Date.now()

  const fetchPromise = fetch(`${BASE}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
  }).then(async res => {
    const ms = Date.now() - start
    let json: any
    try { json = await res.json() } catch { json = null }
    return { status: res.status, json, ms }
  })

  const timeoutPromise = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error(`Timeout after ${fmt(timeoutMs)}`)), timeoutMs)
  )

  return Promise.race([fetchPromise, timeoutPromise])
}

async function step(
  num: number,
  name: string,
  fn: () => Promise<{ pass: boolean; detail: string; ms: number }>
): Promise<boolean> {
  if (num < FROM_STEP) {
    console.log(`[${num}/17] ${name} — SKIPPED`)
    return true
  }
  const totalSteps = 17
  process.stdout.write(`[${num}/${totalSteps}] ${name}...\n`)

  try {
    const { pass, detail, ms } = await fn()
    const icon = pass ? '✅' : '❌'
    console.log(`  ${icon} ${pass ? 'PASS' : 'FAIL'} (${fmt(ms)})${detail ? ' — ' + detail : ''}`)
    results.push({ num, name, pass, detail, ms })
    return pass
  } catch (e: any) {
    const detail = e.message ?? String(e)
    console.log(`  ❌ FAIL — ${detail}`)
    results.push({ num, name, pass: false, detail, ms: 0 })
    return false
  }
}

// Helper: GET project and find latest checkpoint by step_name + status
async function findCheckpoint(stepName: string, status: string): Promise<string | null> {
  const { json } = await fetchJSON('GET', `/api/projects/${PROJECT_ID}`)
  const checkpoints: any[] = json?.checkpoints ?? []
  const found = checkpoints
    .filter((c: any) => c.step_name === stepName && c.status === status)
    .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  return found.length > 0 ? found[0].id : null
}

async function approveCheckpoint(stepName: string): Promise<{ pass: boolean; detail: string; ms: number }> {
  const start = Date.now()
  const cpId = await findCheckpoint(stepName, 'pending')
  if (!cpId) {
    return { pass: false, detail: `No pending checkpoint found for step: ${stepName}`, ms: Date.now() - start }
  }
  const { status, json, ms } = await fetchJSON('POST', `/api/checkpoints/${cpId}/approve`, {})
  if (!json?.success) {
    return { pass: false, detail: `Approve failed: ${JSON.stringify(json).slice(0, 200)}`, ms }
  }
  return { pass: true, detail: `checkpoint_id: ${cpId}`, ms: Date.now() - start }
}

async function main() {
  console.log('🤖 MDA Agent Flow Tests')
  console.log('=======================')
  console.log(`Project: ${PROJECT_ID}`)
  console.log(`Server:  ${BASE}`)
  console.log('')

  // ── Pre-flight: server check ────────────────────────────────────────────────
  console.log('Checking server...')
  try {
    await fetchJSON('GET', '/api/projects', undefined, 5000)
    console.log('✅ Server is up\n')
  } catch {
    console.error('❌ Dev server not reachable at', BASE)
    console.error('   Start it with: npm run dev')
    process.exit(1)
  }

  // ── Step 1: Verify project exists ──────────────────────────────────────────
  let ok = await step(1, 'Verify project exists', async () => {
    const { status, json, ms } = await fetchJSON('GET', `/api/projects/${PROJECT_ID}`)
    if (status !== 200 || json?.error) {
      return { pass: false, detail: `Project not found — run seed-byke.ts first. (${JSON.stringify(json).slice(0, 100)})`, ms }
    }
    if (json.id !== PROJECT_ID) {
      return { pass: false, detail: `id mismatch: got ${json.id}`, ms }
    }
    return { pass: true, detail: `name: "${json.name}", domain: "${json.domain}"`, ms }
  })
  if (!ok) { printSummary(); process.exit(1) }

  // ── Step 2: Execute Direction ───────────────────────────────────────────────
  ok = await step(2, 'Execute Direction (Claude API call — up to 200s)', async () => {
    const { status, json, ms } = await fetchJSON('POST', `/api/agent/${PROJECT_ID}/execute-direction`, {}, 200000)
    if (!json?.success) return { pass: false, detail: `${JSON.stringify(json).slice(0, 200)}`, ms }
    const out = json.output
    const required = ['strategic_summary', 'competitive_positioning', 'keyword_strategy', 'content_plan_overview', 'success_metrics']
    const missing = required.filter(k => !out?.[k])
    if (missing.length) return { pass: false, detail: `Missing fields: ${missing.join(', ')}`, ms }
    return { pass: true, detail: `strategic_summary: "${String(out.strategic_summary).slice(0, 80)}..."`, ms }
  })
  if (!ok) { printSummary(); process.exit(1) }

  // ── Step 3: Approve execute-direction checkpoint ────────────────────────────
  ok = await step(3, 'Approve execution_direction checkpoint', async () => {
    return approveCheckpoint('execution_direction')
  })
  if (!ok) { printSummary(); process.exit(1) }

  // ── Step 4: Competitor Research ────────────────────────────────────────────
  ok = await step(4, 'Competitor Research (web search enabled — up to 200s)', async () => {
    const { status, json, ms } = await fetchJSON('POST', `/api/agent/${PROJECT_ID}/competitor-research`, {}, 200000)
    if (!json?.success) return { pass: false, detail: `${JSON.stringify(json).slice(0, 200)}`, ms }
    const out = json.output
    if (!Array.isArray(out?.competitors) || out.competitors.length === 0) {
      return { pass: false, detail: `Expected competitors array, got: ${JSON.stringify(out).slice(0, 200)}`, ms }
    }
    const missingUrl = out.competitors.find((c: any) => !c.url)
    if (missingUrl) return { pass: false, detail: 'Competitor missing url field', ms }
    return { pass: true, detail: `${out.competitors.length} competitors found`, ms }
  })

  // ── Step 5: Approve competitor research checkpoint ─────────────────────────
  ok = await step(5, 'Approve competitor_research checkpoint', async () => {
    return approveCheckpoint('competitor_research')
  })

  // ── Step 6: Website Audit ──────────────────────────────────────────────────
  ok = await step(6, 'Website Audit (PageSpeed + Claude — up to 200s)', async () => {
    const { status, json, ms } = await fetchJSON('POST', `/api/agent/${PROJECT_ID}/website-audit`, {}, 200000)
    if (!json?.success) return { pass: false, detail: `${JSON.stringify(json).slice(0, 200)}`, ms }
    const out = json.output
    if (typeof out?.overall_score !== 'number') {
      return { pass: false, detail: `overall_score not a number: ${JSON.stringify(out).slice(0, 200)}`, ms }
    }
    if (!Array.isArray(out?.critical_issues)) {
      return { pass: false, detail: `critical_issues not an array`, ms }
    }
    return { pass: true, detail: `overall_score: ${out.overall_score}, critical_issues: ${out.critical_issues.length}`, ms }
  })

  // ── Step 7: Approve website audit checkpoint ───────────────────────────────
  await step(7, 'Approve website_audit checkpoint', async () => {
    return approveCheckpoint('website_audit')
  })

  // ── Step 8: Keyword Research ───────────────────────────────────────────────
  ok = await step(8, 'Keyword Research (Claude API call — up to 200s)', async () => {
    const { status, json, ms } = await fetchJSON('POST', `/api/agent/${PROJECT_ID}/keyword-research`, {}, 200000)
    if (!json?.success) return { pass: false, detail: `${JSON.stringify(json).slice(0, 200)}`, ms }
    const out = json.output
    if (!Array.isArray(out?.keywords) || out.keywords.length === 0) {
      return { pass: false, detail: `Expected keywords array, got: ${JSON.stringify(out).slice(0, 200)}`, ms }
    }
    const required = ['keyword', 'intent', 'priority_score']
    const kw = out.keywords[0]
    const missing = required.filter(k => kw[k] === undefined)
    if (missing.length) return { pass: false, detail: `First keyword missing: ${missing.join(', ')}`, ms }
    return { pass: true, detail: `${out.keywords.length} keywords, ${out.clusters?.length ?? 0} clusters`, ms }
  })

  // ── Step 9: Approve keyword research checkpoint ────────────────────────────
  await step(9, 'Approve keyword_research checkpoint', async () => {
    return approveCheckpoint('keyword_research')
  })

  // ── Step 10: Set Brand Direction ───────────────────────────────────────────
  ok = await step(10, 'Set Brand Direction', async () => {
    const brandDirection = "The Byke Hotels positions itself as India's trusted direct-booking hotel chain for families and corporate travelers. Voice: warm, trustworthy, value-focused. We emphasize authenticity, local experiences, and the comfort of booking direct without OTA markups."
    const { status, json, ms } = await fetchJSON(
      'POST',
      `/api/projects/${PROJECT_ID}/brand-direction`,
      { brand_direction: brandDirection }
    )
    if (!json?.success) return { pass: false, detail: `${JSON.stringify(json).slice(0, 200)}`, ms }
    return { pass: true, detail: `Brand direction saved`, ms }
  })

  // ── Step 11: EEAT Plan ─────────────────────────────────────────────────────
  ok = await step(11, 'EEAT Plan (Claude API call — up to 200s)', async () => {
    const { status, json, ms } = await fetchJSON('POST', `/api/agent/${PROJECT_ID}/eeat-plan`, {}, 200000)
    if (!json?.success) return { pass: false, detail: `${JSON.stringify(json).slice(0, 200)}`, ms }
    const out = json.output
    const required = ['experience_signals', 'expertise_signals', 'authority_signals', 'trust_signals']
    const missing = required.filter(k => !Array.isArray(out?.[k]) || out[k].length === 0)
    if (missing.length) return { pass: false, detail: `Missing or empty signal arrays: ${missing.join(', ')}`, ms }
    return { pass: true, detail: `All 4 EEAT signal arrays present`, ms }
  })

  // ── Step 12: Approve EEAT plan checkpoint ─────────────────────────────────
  await step(12, 'Approve eeat_plan checkpoint', async () => {
    return approveCheckpoint('eeat_plan')
  })

  // ── Step 13: Content Pillars ───────────────────────────────────────────────
  ok = await step(13, 'Content Pillars (Claude API call — up to 200s)', async () => {
    const { status, json, ms } = await fetchJSON('POST', `/api/agent/${PROJECT_ID}/content-pillars`, {}, 200000)
    if (!json?.success) return { pass: false, detail: `${JSON.stringify(json).slice(0, 200)}`, ms }
    const out = json.output
    if (!Array.isArray(out?.pillars) || out.pillars.length === 0) {
      return { pass: false, detail: `Expected pillars array, got: ${JSON.stringify(out).slice(0, 200)}`, ms }
    }
    const missingBuckets = out.pillars.find((p: any) => !p.name || !Array.isArray(p.buckets))
    if (missingBuckets) return { pass: false, detail: `Pillar missing name or buckets`, ms }
    return { pass: true, detail: `${out.pillars.length} pillars`, ms }
  })

  // ── Step 14: Approve content pillars checkpoint ────────────────────────────
  await step(14, 'Approve content_pillars checkpoint', async () => {
    return approveCheckpoint('content_pillars')
  })

  // ── Step 15: Content Draft ─────────────────────────────────────────────────
  ok = await step(15, 'Content Draft (Claude API call — up to 200s)', async () => {
    const { status, json, ms } = await fetchJSON(
      'POST',
      `/api/agent/${PROJECT_ID}/content-draft`,
      { topic: 'Best Budget Hotels in Goa with Beach Access', target_keyword: 'budget hotels in goa' },
      200000
    )
    if (!json?.success) return { pass: false, detail: `${JSON.stringify(json).slice(0, 200)}`, ms }
    const out = json.output
    if (!out?.title) return { pass: false, detail: 'Missing title', ms }
    if (!out?.body || out.body.length < 500) return { pass: false, detail: `Body too short: ${out?.body?.length ?? 0} chars`, ms }
    if (!out?.word_count || out.word_count < 100) return { pass: false, detail: `word_count too low: ${out?.word_count}`, ms }
    return { pass: true, detail: `title: "${out.title.slice(0, 60)}", words: ${out.word_count}`, ms }
  })

  // ── Step 16: Section 12 Evaluation ────────────────────────────────────────
  await step(16, 'Section 12 Evaluation (Claude API call — up to 200s)', async () => {
    const { status, json, ms } = await fetchJSON('POST', `/api/agent/${PROJECT_ID}/section12`, {}, 200000)
    if (!json?.success) return { pass: false, detail: `${JSON.stringify(json).slice(0, 200)}`, ms }
    const out = json.output
    const validHealth = ['good', 'warning', 'critical']
    if (!validHealth.includes(out?.overall_health)) {
      return { pass: false, detail: `overall_health invalid: "${out?.overall_health}"`, ms }
    }
    if (!out?.summary) return { pass: false, detail: 'Missing summary', ms }
    return { pass: true, detail: `overall_health: "${out.overall_health}" — ${String(out.summary).slice(0, 80)}`, ms }
  })

  // ── Step 17: Feedback Thread ───────────────────────────────────────────────
  await step(17, 'Feedback Thread (POST + GET)', async () => {
    const start = Date.now()

    const postRes = await fetchJSON('POST', '/api/feedback', {
      project_id: PROJECT_ID,
      phase: 'research',
      content: 'Competitor research looks comprehensive. Good identification of MakeMyTrip as SEO competitor.',
    })
    if (!postRes.json?.success) {
      return { pass: false, detail: `POST failed: ${JSON.stringify(postRes.json).slice(0, 200)}`, ms: postRes.ms }
    }

    const getRes = await fetchJSON('GET', `/api/feedback?project_id=${PROJECT_ID}`)
    if (!Array.isArray(getRes.json) || getRes.json.length === 0) {
      return { pass: false, detail: `GET returned empty or non-array: ${JSON.stringify(getRes.json).slice(0, 200)}`, ms: getRes.ms }
    }

    return { pass: true, detail: `${getRes.json.length} feedback items`, ms: Date.now() - start }
  })

  printSummary()
}

function printSummary() {
  const totalMs = Date.now() - suiteStart
  const passed = results.filter(r => r.pass).length
  const failed = results.filter(r => !r.pass)

  console.log('')
  console.log('=====================================')
  console.log(`TEST RESULTS: ${passed}/${results.length} passed`)
  console.log('=====================================')
  console.log(`PASSED: ${passed}`)
  if (failed.length > 0) {
    console.log(`FAILED: ${failed.length}`)
    for (const f of failed) {
      console.log(`  - Step ${f.num}: ${f.name} — ${f.detail}`)
    }
  } else {
    console.log('FAILED: 0')
  }
  console.log('=====================================')
  console.log(`Total time: ${fmt(totalMs)}`)
  console.log('')
  if (failed.length > 0) process.exit(1)
}

main().catch(e => {
  console.error('\nFatal error:', e.message)
  printSummary()
  process.exit(1)
})
