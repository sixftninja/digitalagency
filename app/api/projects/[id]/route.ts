import { NextRequest, NextResponse } from 'next/server'
import { getProject, getForm1, getForm2, getCheckpoints, getContentPieces, getFeedback } from '@/lib/db'

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const project = getProject(params.id)
    if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const form1 = getForm1(params.id)
    const form2 = getForm2(params.id)
    const checkpoints = getCheckpoints(params.id)
    const content_pieces = getContentPieces(params.id)
    const feedback_thread = getFeedback(params.id)

    return NextResponse.json({ ...project, form1, form2, checkpoints, content_pieces, feedback_thread })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
