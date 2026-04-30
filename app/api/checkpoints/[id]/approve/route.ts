import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

const PHASE_MAP: Record<string, string> = {
  execution_direction: 'research',
  competitor_research: 'research',
  website_audit: 'research',
  keyword_research: 'strategy',
  eeat_plan: 'strategy',
  content_pillars: 'content',
}

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const db = getDb()
    const cp = db.prepare('SELECT * FROM checkpoints WHERE id = ?').get(params.id) as any
    if (!cp) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    db.prepare(`UPDATE checkpoints SET status = 'approved', decided_at = datetime('now') WHERE id = ?`).run(params.id)

    const nextPhase = PHASE_MAP[cp.step_name]
    if (nextPhase) {
      db.prepare(`UPDATE projects SET current_phase = ?, updated_at = datetime('now') WHERE id = ?`).run(nextPhase, cp.project_id)
    }

    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
