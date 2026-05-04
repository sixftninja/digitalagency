import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { buildContext, contextSlice } from '@/lib/context'
import { callClaude } from '@/lib/claude'
import { systemPrompt, buildUserPrompt } from '@/lib/prompts/competitor_research'
import { getBacklinkProfile } from '@/lib/ahrefs'
import { randomUUID } from 'crypto'

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const context = buildContext(params.id)
    const slice = contextSlice(context, 'competitor_research')

    const allCompetitors: string[] = [
      ...(slice.direct_competitors ?? []),
      ...(slice.seo_competitors ?? []),
    ]

    const backlinkProfiles = await Promise.all(
      allCompetitors.map(async (domain: string) => ({
        domain,
        profile: await getBacklinkProfile(domain),
      }))
    )

    const enrichedSlice = { ...slice, competitor_backlinks: backlinkProfiles }
    const userPrompt = buildUserPrompt(enrichedSlice)

    const output = await callClaude('competitor_research', systemPrompt, userPrompt, params.id, true)
    const outputStr = JSON.stringify(output)

    const db = getDb()
    const cpId = randomUUID()
    db.prepare(`INSERT INTO checkpoints (id, project_id, step_name, status, agent_output) VALUES (?, ?, ?, 'pending', ?)`)
      .run(cpId, params.id, 'competitor_research', outputStr)
    db.prepare(`INSERT INTO agent_runs (id, project_id, step_name, status) VALUES (?, ?, 'competitor_research', 'complete')`)
      .run(randomUUID(), params.id)

    return NextResponse.json({ success: true, checkpoint_id: cpId, output })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
