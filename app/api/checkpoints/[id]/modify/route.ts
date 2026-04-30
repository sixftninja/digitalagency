import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { modified_output } = await req.json()
    const db = getDb()
    db.prepare(`UPDATE checkpoints SET agent_output = ?, status = 'approved', decided_at = datetime('now') WHERE id = ?`)
      .run(modified_output, params.id)
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
