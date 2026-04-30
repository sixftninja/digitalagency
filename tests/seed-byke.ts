import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'

const PROJECT_ID = 'byke-test-project-001'
const DB_PATH = path.join(__dirname, '../data/mda.db')

// Ensure data dir exists
const dataDir = path.dirname(DB_PATH)
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

const db = new Database(DB_PATH)
db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON')

// Ensure tables exist (safe to re-run)
db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    domain TEXT NOT NULL,
    industry TEXT,
    geography TEXT,
    language TEXT,
    business_model TEXT,
    status TEXT DEFAULT 'intake',
    current_phase TEXT DEFAULT 'form1',
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS form1_data (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id),
    business_objectives TEXT,
    seo_targets TEXT,
    audience TEXT,
    competitors TEXT,
    domain_analysis TEXT,
    technical_snapshot TEXT,
    keyword_summary TEXT,
    content_strategy TEXT,
    backlink_strategy TEXT,
    local_seo TEXT,
    tools_access TEXT,
    budget_limit TEXT,
    brand_direction TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS form2_data (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id),
    primary_kpi TEXT,
    kpi_targets TEXT,
    secondary_kpis TEXT,
    keyword_tracking TEXT,
    page_tracking TEXT,
    technical_monitoring TEXT,
    backlink_monitoring TEXT,
    content_tracking TEXT,
    competitor_monitoring TEXT,
    reporting_config TEXT,
    section12_rules TEXT,
    context_notes TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS agent_runs (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id),
    step_name TEXT NOT NULL,
    status TEXT DEFAULT 'running',
    input_tokens INTEGER DEFAULT 0,
    output_tokens INTEGER DEFAULT 0,
    cost_usd REAL DEFAULT 0,
    duration_ms INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS checkpoints (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id),
    step_name TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    agent_output TEXT,
    human_decision TEXT,
    human_notes TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    decided_at TEXT
  );

  CREATE TABLE IF NOT EXISTS feedback_thread (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id),
    phase TEXT NOT NULL,
    author TEXT DEFAULT 'human',
    content TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS content_pieces (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id),
    title TEXT,
    topic TEXT,
    target_keyword TEXT,
    meta_description TEXT,
    body TEXT,
    status TEXT DEFAULT 'draft',
    word_count INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );
`)

console.log(`Cleaning existing records for ${PROJECT_ID}...`)

// Delete in dependency order (foreign keys ON)
// Child tables use project_id FK; projects table uses id PK
const childTables = [
  'content_pieces',
  'feedback_thread',
  'checkpoints',
  'agent_runs',
  'form2_data',
  'form1_data',
]
for (const table of childTables) {
  db.prepare(`DELETE FROM ${table} WHERE project_id = ?`).run(PROJECT_ID)
}
db.prepare(`DELETE FROM projects WHERE id = ?`).run(PROJECT_ID)

// ── Project row ─────────────────────────────────────────────────────────────
db.prepare(`
  INSERT INTO projects (id, name, domain, industry, geography, language, business_model, status, current_phase)
  VALUES (?, ?, ?, ?, ?, ?, ?, 'active', 'execution_direction')
`).run(
  PROJECT_ID,
  'The Byke Organic Visibility Expansion',
  'thebyke.com',
  'Hospitality – Hotel Chain',
  'Pan India',
  'English',
  'B2C'
)

// ── form1_data row ───────────────────────────────────────────────────────────
// All JSON fields structured to match exactly what buildContext() / contextSlice() reads

const business_objectives = JSON.stringify([
  'Direct Bookings',
  'Reduce OTA Dependency',
  'Traffic Growth',
  'Lead Generation',
])

const seo_targets = JSON.stringify({
  traffic_3_6: '120000',
  traffic_6_12: '250000',
  keywords_top10: '500',
  priority_pages: 'Location hotel pages, city landing pages',
  revenue_target: '₹8 Cr/month',
  conversion_rate: '2.2%',
})

const audience = JSON.stringify({
  persona: 'Families and corporate travelers seeking value-for-money stays across India. Primarily metro-based, aged 28–55, planning leisure or business trips.',
  intents: ['Transactional'],
  pain_points: 'OTA dependency and price markups, difficulty trusting direct booking rates, lack of location-specific content, poor UX on hotel brand websites.',
})

const competitors = JSON.stringify({
  direct: ['lemontreehotels.com', 'gingerhotels.com'],
  seo: ['makemytrip.com', 'booking.com'],
  strengths: 'Massive domain authority, OTA aggregator traffic, wide inventory and user reviews',
  weaknesses: 'Generic content with poor location-specific SEO, weak brand differentiation, high commission dependency',
  gaps: 'Location-specific SEO pages, hotel amenity deep-dives, local experience content',
})

const domain_analysis = JSON.stringify({
  age: '12 years',
  authority: '35',
  indexed_pages: '800',
  current_traffic: '60000',
  top_pages: '/hotels-in-goa, /hotels-in-lonavala',
  has_blog: true,
})

const technical_snapshot = JSON.stringify({
  cms: 'Custom',
  site_speed: 'Average',
  mobile_friendly: 'Good',
  core_web_vitals: 'Needs Improvement',
  issues: 'Duplicate location pages, missing canonical tags, slow LCP on mobile',
})

const keyword_summary = JSON.stringify({
  primary: 'hotels in lonavala, budget hotels in goa, hotels near mumbai',
  secondary: 'family hotels india, corporate hotels mumbai, weekend getaway hotels',
  longtail: 'affordable hotels in lonavala with pool, budget hotels in north goa with beach access',
  difficulty: 'Mixed',
  volume_range: '1000-50000/month',
})

const content_strategy = JSON.stringify({
  types: ['Blogs', 'Landing Pages'],
  publish_freq: '20',
  quality: 'Medium',
  gaps: 'City landing pages, hotel comparison pages, location-specific amenity pages',
})

const backlink_strategy = JSON.stringify({
  strength: 'Moderate',
  link_types: ['Guest Posts', 'Directory Listings', 'PR Links'],
  monthly_target: '50',
})

const local_seo = JSON.stringify({
  gbp_status: 'Active',
  num_locations: '35',
  local_keywords: 'hotels near me lonavala, hotels in goa near beach, budget hotels in pune',
})

const tools_access = JSON.stringify({
  google_analytics: true,
  google_search_console: true,
  ahrefs: false,
})

const budget_limit = '₹3,00,000/month'

db.prepare(`
  INSERT INTO form1_data (
    id, project_id,
    business_objectives, seo_targets, audience, competitors,
    domain_analysis, technical_snapshot, keyword_summary,
    content_strategy, backlink_strategy, local_seo,
    tools_access, budget_limit
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`).run(
  'byke-form1-001',
  PROJECT_ID,
  business_objectives,
  seo_targets,
  audience,
  competitors,
  domain_analysis,
  technical_snapshot,
  keyword_summary,
  content_strategy,
  backlink_strategy,
  local_seo,
  tools_access,
  budget_limit
)

db.close()

console.log('')
console.log('✅ Byke project seeded successfully')
console.log(`   project_id: ${PROJECT_ID}`)
console.log(`   Test URL: http://localhost:3000/projects/${PROJECT_ID}`)
console.log('')
