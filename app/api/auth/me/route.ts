import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getSessionByToken, getUserById } from '@/lib/db'

export async function GET(_req: NextRequest) {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('mda_session')?.value
    if (!token) return NextResponse.json({ success: false })

    const session = getSessionByToken(token)
    if (!session) return NextResponse.json({ success: false })
    if (new Date(session.expires_at) < new Date()) return NextResponse.json({ success: false })

    const user = getUserById(session.user_id)
    if (!user) return NextResponse.json({ success: false })

    return NextResponse.json({ success: true, user: { id: user.id, email: user.email } })
  } catch {
    return NextResponse.json({ success: false })
  }
}
