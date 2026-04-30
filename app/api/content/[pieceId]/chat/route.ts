import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { callClaude } from '@/lib/claude'

export async function POST(req: NextRequest, { params }: { params: { pieceId: string } }) {
  try {
    const { message, current_content, project_id } = await req.json()

    const systemPrompt = `You are an expert SEO content editor. The user wants to modify a piece of content. Apply their requested changes and return the updated content. Respond ONLY with valid JSON: { "updated_content": string, "explanation": string }. The updated_content should contain the full revised HTML content.`
    const userPrompt = `Current content:\n${current_content}\n\nUser request: ${message}`

    const result = await callClaude('content_chat', systemPrompt, userPrompt, project_id)

    if (result.updated_content) {
      const wordCount = result.updated_content.replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length
      getDb().prepare(`UPDATE content_pieces SET body = ?, word_count = ?, updated_at = datetime('now') WHERE id = ?`)
        .run(result.updated_content, wordCount, params.pieceId)
    }

    return NextResponse.json(result)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
