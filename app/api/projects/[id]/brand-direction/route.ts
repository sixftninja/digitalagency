import { NextRequest, NextResponse } from 'next/server'
import { getDb, getForm1 } from '@/lib/db'
import { randomUUID } from 'crypto'

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { brand_direction } = await req.json()
    const db = getDb()
    const existing = getForm1(params.id)

    if (existing) {
      db.prepare(`UPDATE form1_data SET brand_direction = ?, updated_at = datetime('now') WHERE project_id = ?`)
        .run(brand_direction, params.id)
    } else {
      db.prepare(`INSERT INTO form1_data (id, project_id, brand_direction) VALUES (?, ?, ?)`)
        .run(randomUUID(), params.id, brand_direction)
    }

    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
