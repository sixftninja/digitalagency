import { NextRequest, NextResponse } from 'next/server'
import { getDb, getFeedback } from '@/lib/db'
import { randomUUID } from 'crypto'

export async function GET(req: NextRequest) {
  try {
    const projectId = req.nextUrl.searchParams.get('project_id')
    if (!projectId) return NextResponse.json({ error: 'project_id required' }, { status: 400 })
    return NextResponse.json(getFeedback(projectId))
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { project_id, phase, content } = await req.json()
    getDb().prepare(`INSERT INTO feedback_thread (id, project_id, phase, content) VALUES (?, ?, ?, ?)`)
      .run(randomUUID(), project_id, phase, content)
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
