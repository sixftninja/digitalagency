import { NextRequest, NextResponse } from 'next/server'
import { getDb, getCheckpoint } from '@/lib/db'
import { buildContext, contextSlice } from '@/lib/context'
import { callClaude } from '@/lib/claude'
import { systemPrompt, buildUserPrompt } from '@/lib/prompts/execution_direction'
import { randomUUID } from 'crypto'

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const context = buildContext(params.id)
    const slice = contextSlice(context, 'execution_direction')
    const userPrompt = buildUserPrompt(slice)

    const output = await callClaude('execution_direction', systemPrompt, userPrompt, params.id, false)
    const outputStr = JSON.stringify(output)

    const db = getDb()
    const cpId = randomUUID()
    db.prepare(`INSERT INTO checkpoints (id, project_id, step_name, status, agent_output) VALUES (?, ?, ?, 'pending', ?)`)
      .run(cpId, params.id, 'execution_direction', outputStr)

    db.prepare(`INSERT INTO agent_runs (id, project_id, step_name, status, duration_ms) VALUES (?, ?, 'execution_direction', 'complete', 0)`)
      .run(randomUUID(), params.id)

    return NextResponse.json({ success: true, checkpoint_id: cpId, output })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
