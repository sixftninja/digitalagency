import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { buildContext, contextSlice } from '@/lib/context'
import { callClaude } from '@/lib/claude'
import { systemPrompt, buildUserPrompt } from '@/lib/prompts/content_draft'
import { randomUUID } from 'crypto'

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { topic, target_keyword } = await req.json()
    if (!topic || !target_keyword) return NextResponse.json({ error: 'topic and target_keyword required' }, { status: 400 })

    const context = buildContext(params.id)
    const slice = contextSlice(context, 'content_draft')
    const userPrompt = buildUserPrompt(slice, topic, target_keyword)

    const output = await callClaude('content_draft', systemPrompt, userPrompt, params.id, false)

    const db = getDb()
    const pieceId = randomUUID()
    const wordCount = (output.body ?? '').replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length

    db.prepare(`
      INSERT INTO content_pieces (id, project_id, title, topic, target_keyword, meta_description, body, word_count)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(pieceId, params.id, output.title ?? topic, topic, target_keyword, output.meta_description ?? '', output.body ?? '', wordCount)

    return NextResponse.json({ success: true, piece_id: pieceId, output })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
