import { NextRequest, NextResponse } from 'next/server'
import { getForm2 } from '@/lib/db'
import { callClaude } from '@/lib/claude'
import { systemPrompt, buildUserPrompt } from '@/lib/prompts/section12_evaluation'
import { mockMonitoringData } from '@/lib/mock-data'

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const form2 = getForm2(params.id)
    let section12_rules = []
    if (form2?.section12_rules) {
      try { section12_rules = JSON.parse(form2.section12_rules) } catch {}
    }

    const slice = {
      section12_rules,
      monitoring_data: mockMonitoringData,
    }
    const userPrompt = buildUserPrompt(slice)

    const output = await callClaude('section12_evaluation', systemPrompt, userPrompt, params.id, false)
    return NextResponse.json({ success: true, output })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
