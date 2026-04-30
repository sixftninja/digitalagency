import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { buildContext, contextSlice } from '@/lib/context'
import { callClaude } from '@/lib/claude'
import { systemPrompt, buildUserPrompt } from '@/lib/prompts/website_audit'
import { randomUUID } from 'crypto'

async function fetchPageSpeed(domain: string) {
  try {
    const url = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https://${domain}&strategy=mobile`
    const res = await fetch(url)
    if (!res.ok) throw new Error('PageSpeed API failed')
    return await res.json()
  } catch {
    return {
      mock: true,
      lighthouseResult: {
        categories: {
          performance: { score: 0.72 },
          seo: { score: 0.85 },
          accessibility: { score: 0.78 },
        }
      }
    }
  }
}

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const context = buildContext(params.id)
    const pagespeed_data = await fetchPageSpeed(context.domain)
    const slice = { ...contextSlice(context, 'website_audit'), pagespeed_data }
    const userPrompt = buildUserPrompt(slice)

    const output = await callClaude('website_audit', systemPrompt, userPrompt, params.id, false)
    const outputStr = JSON.stringify(output)

    const db = getDb()
    const cpId = randomUUID()
    db.prepare(`INSERT INTO checkpoints (id, project_id, step_name, status, agent_output) VALUES (?, ?, ?, 'pending', ?)`)
      .run(cpId, params.id, 'website_audit', outputStr)
    db.prepare(`INSERT INTO agent_runs (id, project_id, step_name, status) VALUES (?, ?, 'website_audit', 'complete')`)
      .run(randomUUID(), params.id)

    return NextResponse.json({ success: true, checkpoint_id: cpId, output })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
