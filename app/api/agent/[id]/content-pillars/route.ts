import { NextRequest, NextResponse } from 'next/server'
import { getDb, getForm1 } from '@/lib/db'
import { buildContext, contextSlice } from '@/lib/context'
import { callClaude } from '@/lib/claude'
import { systemPrompt, buildUserPrompt } from '@/lib/prompts/content_pillars'
import { randomUUID } from 'crypto'

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const form1 = getForm1(params.id)
    if (!form1?.brand_direction) {
      return NextResponse.json({ error: 'Brand direction must be set first' }, { status: 400 })
    }

    const context = buildContext(params.id)
    const slice = contextSlice(context, 'content_pillars')
    const userPrompt = buildUserPrompt(slice)

    const output = await callClaude('content_pillars', systemPrompt, userPrompt, params.id, false)
    const outputStr = JSON.stringify(output)

    const db = getDb()
    const cpId = randomUUID()
    db.prepare(`INSERT INTO checkpoints (id, project_id, step_name, status, agent_output) VALUES (?, ?, ?, 'pending', ?)`)
      .run(cpId, params.id, 'content_pillars', outputStr)
    db.prepare(`INSERT INTO agent_runs (id, project_id, step_name, status) VALUES (?, ?, 'content_pillars', 'complete')`)
      .run(randomUUID(), params.id)

    return NextResponse.json({ success: true, checkpoint_id: cpId, output })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
