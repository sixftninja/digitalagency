import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'

const DB_PATH = path.join(process.cwd(), 'data', 'mda.db')

function initDb(): Database.Database {
  const dir = path.dirname(DB_PATH)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })

  const db = new Database(DB_PATH)
  db.pragma('journal_mode = WAL')
  db.pragma('foreign_keys = ON')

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

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS invites (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      code TEXT UNIQUE NOT NULL,
      used INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id),
      token TEXT UNIQUE NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `)

  // Add user_id to projects if not already present
  try {
    db.exec('ALTER TABLE projects ADD COLUMN user_id TEXT')
  } catch {
    // column already exists
  }

  return db
}

let _db: Database.Database | null = null

export function getDb(): Database.Database {
  if (!_db) _db = initDb()
  return _db
}

export const db = new Proxy({} as Database.Database, {
  get(_target, prop) {
    return (getDb() as any)[prop]
  }
})

export function getProject(id: string) {
  return getDb().prepare('SELECT * FROM projects WHERE id = ?').get(id) as any
}

export function getAllProjects() {
  return getDb().prepare('SELECT * FROM projects ORDER BY updated_at DESC').all() as any[]
}

export function getForm1(projectId: string) {
  return getDb().prepare('SELECT * FROM form1_data WHERE project_id = ?').get(projectId) as any
}

export function getForm2(projectId: string) {
  return getDb().prepare('SELECT * FROM form2_data WHERE project_id = ?').get(projectId) as any
}

export function getCheckpoint(projectId: string, stepName: string) {
  return getDb().prepare('SELECT * FROM checkpoints WHERE project_id = ? AND step_name = ? ORDER BY created_at DESC LIMIT 1').get(projectId, stepName) as any
}

export function getCheckpoints(projectId: string) {
  return getDb().prepare('SELECT * FROM checkpoints WHERE project_id = ? ORDER BY created_at DESC').all(projectId) as any[]
}

export function getFeedback(projectId: string) {
  return getDb().prepare('SELECT * FROM feedback_thread WHERE project_id = ? ORDER BY created_at ASC').all(projectId) as any[]
}

export function getContentPieces(projectId: string) {
  return getDb().prepare('SELECT * FROM content_pieces WHERE project_id = ? ORDER BY created_at DESC').all(projectId) as any[]
}

// ── Auth helpers ──────────────────────────────────────────────────────────────

export function getUserByEmail(email: string) {
  return getDb().prepare('SELECT * FROM users WHERE email = ?').get(email) as any
}

export function getUserById(id: string) {
  return getDb().prepare('SELECT id, email, created_at FROM users WHERE id = ?').get(id) as any
}

export function createUser(id: string, email: string, passwordHash: string) {
  return getDb().prepare('INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)').run(id, email, passwordHash)
}

export function getInvite(email: string, code: string) {
  return getDb().prepare('SELECT * FROM invites WHERE email = ? AND code = ? AND used = 0').get(email, code) as any
}

export function markInviteUsed(id: string) {
  return getDb().prepare('UPDATE invites SET used = 1 WHERE id = ?').run(id)
}

export function createSession(id: string, userId: string, token: string, expiresAt: string) {
  return getDb().prepare('INSERT INTO sessions (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)').run(id, userId, token, expiresAt)
}

export function getSessionByToken(token: string) {
  return getDb().prepare('SELECT * FROM sessions WHERE token = ?').get(token) as any
}

export function deleteSession(token: string) {
  return getDb().prepare('DELETE FROM sessions WHERE token = ?').run(token)
}

export function upsertInvite(id: string, email: string, code: string) {
  return getDb().prepare('INSERT OR REPLACE INTO invites (id, email, code, used) VALUES (?, ?, ?, 0)').run(id, email, code)
}
