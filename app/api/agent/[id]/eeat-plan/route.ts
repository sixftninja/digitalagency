import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { buildContext, contextSlice } from '@/lib/context'
import { callClaude } from '@/lib/claude'
import { systemPrompt, buildUserPrompt } from '@/lib/prompts/eeat_plan'
import { randomUUID } from 'crypto'

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const context = buildContext(params.id)
    const slice = contextSlice(context, 'eeat_plan')
    const userPrompt = buildUserPrompt(slice)

    const output = await callClaude('eeat_plan', systemPrompt, userPrompt, params.id, false)
    const outputStr = JSON.stringify(output)

    const db = getDb()
    const cpId = randomUUID()
    db.prepare(`INSERT INTO checkpoints (id, project_id, step_name, status, agent_output) VALUES (?, ?, ?, 'pending', ?)`)
      .run(cpId, params.id, 'eeat_plan', outputStr)
    db.prepare(`INSERT INTO agent_runs (id, project_id, step_name, status) VALUES (?, ?, 'eeat_plan', 'complete')`)
      .run(randomUUID(), params.id)

    return NextResponse.json({ success: true, checkpoint_id: cpId, output })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
