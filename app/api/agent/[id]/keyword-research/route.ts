import { NextRequest, NextResponse } from 'next/server'
import { getDb, getCheckpoint } from '@/lib/db'
import { buildContext, contextSlice } from '@/lib/context'
import { callClaude } from '@/lib/claude'
import { systemPrompt, buildUserPrompt } from '@/lib/prompts/keyword_research'
import { randomUUID } from 'crypto'

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const competitorCp = getCheckpoint(params.id, 'competitor_research')
    if (!competitorCp || competitorCp.status !== 'approved') {
      return NextResponse.json({ error: 'Competitor research must be approved first' }, { status: 400 })
    }

    const context = buildContext(params.id)
    const slice = contextSlice(context, 'keyword_research')
    const userPrompt = buildUserPrompt(slice)

    const output = await callClaude('keyword_research', systemPrompt, userPrompt, params.id, false)
    const outputStr = JSON.stringify(output)

    const db = getDb()
    const cpId = randomUUID()
    db.prepare(`INSERT INTO checkpoints (id, project_id, step_name, status, agent_output) VALUES (?, ?, ?, 'pending', ?)`)
      .run(cpId, params.id, 'keyword_research', outputStr)
    db.prepare(`INSERT INTO agent_runs (id, project_id, step_name, status) VALUES (?, ?, 'keyword_research', 'complete')`)
      .run(randomUUID(), params.id)

    return NextResponse.json({ success: true, checkpoint_id: cpId, output })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
