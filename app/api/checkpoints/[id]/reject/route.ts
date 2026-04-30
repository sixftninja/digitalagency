import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { reason } = await req.json()
    const db = getDb()
    db.prepare(`UPDATE checkpoints SET status = 'rejected', human_notes = ?, decided_at = datetime('now') WHERE id = ?`)
      .run(reason, params.id)
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
