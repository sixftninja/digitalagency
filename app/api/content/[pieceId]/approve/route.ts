import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export async function POST(_req: NextRequest, { params }: { params: { pieceId: string } }) {
  try {
    getDb().prepare(`UPDATE content_pieces SET status = 'approved', updated_at = datetime('now') WHERE id = ?`).run(params.pieceId)
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
