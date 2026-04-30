import { NextRequest, NextResponse } from 'next/server'
import { getDb, getForm2 } from '@/lib/db'
import { randomUUID } from 'crypto'

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await req.json()
    const db = getDb()
    const existing = getForm2(params.id)

    const fields = ['primary_kpi', 'kpi_targets', 'secondary_kpis', 'keyword_tracking', 'page_tracking',
      'technical_monitoring', 'backlink_monitoring', 'content_tracking', 'competitor_monitoring',
      'reporting_config', 'section12_rules', 'context_notes']

    const jsonFields = fields.filter(f => !['primary_kpi', 'context_notes'].includes(f))
    const values: Record<string, string> = {
      primary_kpi: body.primary_kpi ?? '',
      context_notes: body.context_notes ?? '',
    }
    for (const f of jsonFields) values[f] = JSON.stringify(body[f] ?? null)

    if (existing) {
      const sets = fields.map(f => `${f} = ?`).join(', ')
      db.prepare(`UPDATE form2_data SET ${sets} WHERE project_id = ?`)
        .run(...fields.map(f => values[f]), params.id)
    } else {
      db.prepare(`
        INSERT INTO form2_data (id, project_id, ${fields.join(', ')})
        VALUES (?, ?, ${fields.map(() => '?').join(', ')})
      `).run(randomUUID(), params.id, ...fields.map(f => values[f]))
    }

    db.prepare(`UPDATE projects SET current_phase = 'monitoring', updated_at = datetime('now') WHERE id = ?`).run(params.id)

    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
