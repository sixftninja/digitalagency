import { NextRequest, NextResponse } from 'next/server'
import { randomBytes, scryptSync } from 'crypto'
import { randomUUID } from 'crypto'
import { getUserByEmail, getInvite, markInviteUsed, createUser, createSession } from '@/lib/db'
import { signSessionCookie } from '@/lib/session'

export async function POST(req: NextRequest) {
  try {
    const { email, invite_code, password } = await req.json()
    if (!email || !invite_code || !password) {
      return NextResponse.json({ success: false, error: 'email, invite_code and password are required' }, { status: 400 })
    }

    const invite = getInvite(email.toLowerCase(), invite_code)
    if (!invite) {
      return NextResponse.json({ success: false, error: 'Invalid or already used invite code for this email' }, { status: 400 })
    }

    const existing = getUserByEmail(email.toLowerCase())
    if (existing) {
      return NextResponse.json({ success: false, error: 'Email already registered' }, { status: 400 })
    }

    const salt = randomBytes(16).toString('hex')
    const hash = scryptSync(password, salt, 64).toString('hex')
    const passwordHash = `${salt}:${hash}`

    const userId = randomUUID()
    createUser(userId, email.toLowerCase(), passwordHash)
    markInviteUsed(invite.id)

    const token = randomBytes(32).toString('hex')
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    createSession(randomUUID(), userId, token, expiresAt)

    const cookieValue = await signSessionCookie(token, expiresAt)
    const response = NextResponse.json({ success: true })
    response.cookies.set('mda_session', cookieValue, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    })
    return response
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 })
  }
}
