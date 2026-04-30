import { NextRequest, NextResponse } from 'next/server'
import { getDb, getAllProjects } from '@/lib/db'
import { randomUUID } from 'crypto'

export async function GET() {
  try {
    const projects = getAllProjects()
    return NextResponse.json(projects)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, domain, industry, geography, language, business_model } = body
    if (!name || !domain) return NextResponse.json({ error: 'name and domain required' }, { status: 400 })

    const id = randomUUID()
    const db = getDb()
    db.prepare(`
      INSERT INTO projects (id, name, domain, industry, geography, language, business_model)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(id, name, domain, industry ?? null, geography ?? null, language ?? 'English', business_model ?? null)

    return NextResponse.json({ success: true, project_id: id })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
