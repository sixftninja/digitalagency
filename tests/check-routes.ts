// Fast sanity check — no Claude API calls. Should complete in < 5s.
const BASE = 'http://localhost:3000'
const PROJECT_ID = 'byke-test-project-001'

interface Result { step: string; pass: boolean; detail: string; ms: number }

async function check(
  label: string,
  method: string,
  path: string,
  body?: object,
  validate?: (status: number, json: any) => string | null
): Promise<Result> {
  const start = Date.now()
  try {
    const res = await fetch(`${BASE}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    })
    const ms = Date.now() - start
    let json: any
    try { json = await res.json() } catch { json = null }

    const validationError = validate ? validate(res.status, json) : null
    if (validationError) {
      return { step: label, pass: false, detail: validationError, ms }
    }
    return { step: label, pass: true, detail: `HTTP ${res.status}`, ms }
  } catch (e: any) {
    return { step: label, pass: false, detail: e.message, ms: Date.now() - start }
  }
}

async function main() {
  console.log('🔍 Route Sanity Check')
  console.log('=====================')
  console.log('')

  const results: Result[] = []

  // 1. GET /api/projects
  results.push(await check(
    'GET /api/projects',
    'GET', '/api/projects',
    undefined,
    (status, json) => {
      if (status !== 200) return `Expected 200, got ${status}`
      if (!Array.isArray(json)) return `Expected array, got ${typeof json}`
      return null
    }
  ))

  // 2. GET /api/projects/byke-test-project-001
  results.push(await check(
    'GET /api/projects/byke-test-project-001',
    'GET', `/api/projects/${PROJECT_ID}`,
    undefined,
    (status, json) => {
      if (status !== 200) return `Expected 200, got ${status} — is DB seeded? Run: npx ts-node --project tests/tsconfig-tests.json tests/seed-byke.ts`
      if (!json || json.id !== PROJECT_ID) return `Expected id=${PROJECT_ID}, got: ${JSON.stringify(json).slice(0, 100)}`
      return null
    }
  ))

  // 3. GET /api/projects/nonexistent-id
  results.push(await check(
    'GET /api/projects/nonexistent-id (expect 404)',
    'GET', '/api/projects/nonexistent-id',
    undefined,
    (status, json) => {
      if (status !== 404 && !(status === 200 && json && json.error)) {
        return `Expected 404 or error body, got ${status}: ${JSON.stringify(json).slice(0, 100)}`
      }
      return null
    }
  ))

  // 4. GET /api/feedback?project_id=byke-test-project-001
  results.push(await check(
    'GET /api/feedback?project_id=byke-test-project-001',
    'GET', `/api/feedback?project_id=${PROJECT_ID}`,
    undefined,
    (status, json) => {
      if (status !== 200) return `Expected 200, got ${status}`
      if (!Array.isArray(json)) return `Expected array, got ${typeof json}`
      return null
    }
  ))

  // 5. POST /api/projects
  let createdProjectId: string | null = null
  results.push(await check(
    'POST /api/projects (create test project)',
    'POST', '/api/projects',
    { name: 'Route Check Test', domain: 'routecheck.example.com' },
    (status, json) => {
      if (status !== 200) return `Expected 200, got ${status}`
      if (!json?.success) return `Expected success: true, got: ${JSON.stringify(json).slice(0, 100)}`
      if (!json?.project_id) return `Expected project_id in response`
      createdProjectId = json.project_id
      return null
    }
  ))

  // Print results
  console.log('')
  let passed = 0
  for (const r of results) {
    const icon = r.pass ? '✅' : '❌'
    const time = `${r.ms}ms`
    console.log(`${icon} ${r.step}`)
    if (!r.pass) console.log(`   └─ ${r.detail}`)
    else console.log(`   └─ ${r.detail} (${time})`)
    if (r.pass) passed++
  }

  console.log('')
  console.log(`Results: ${passed}/${results.length} passed`)
  if (passed === results.length) {
    console.log('✅ All route checks passed. Ready for full agent flow tests.')
  } else {
    console.log('❌ Some checks failed. Fix issues before running agent flow tests.')
    process.exit(1)
  }
}

main().catch(e => {
  console.error('Fatal error:', e.message)
  process.exit(1)
})
