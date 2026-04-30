import { NextRequest, NextResponse } from 'next/server'
import { getDb, getForm1 } from '@/lib/db'
import { randomUUID } from 'crypto'

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await req.json()
    const db = getDb()
    const existing = getForm1(params.id)

    const fields = [
      'business_objectives', 'seo_targets', 'audience', 'competitors',
      'domain_analysis', 'technical_snapshot', 'keyword_summary',
      'content_strategy', 'backlink_strategy', 'local_seo', 'tools_access', 'budget_limit'
    ]

    const jsonFields = fields.filter(f => f !== 'budget_limit')
    const values: Record<string, string> = { budget_limit: body.budget_limit ?? '' }
    for (const f of jsonFields) {
      values[f] = JSON.stringify(body[f] ?? null)
    }

    if (existing) {
      const sets = fields.map(f => `${f} = ?`).join(', ')
      db.prepare(`UPDATE form1_data SET ${sets}, updated_at = datetime('now') WHERE project_id = ?`)
        .run(...fields.map(f => values[f]), params.id)
    } else {
      db.prepare(`
        INSERT INTO form1_data (id, project_id, ${fields.join(', ')})
        VALUES (?, ?, ${fields.map(() => '?').join(', ')})
      `).run(randomUUID(), params.id, ...fields.map(f => values[f]))
    }

    db.prepare(`UPDATE projects SET current_phase = 'execution_direction', updated_at = datetime('now') WHERE id = ?`).run(params.id)

    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
