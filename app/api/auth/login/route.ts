import { NextRequest, NextResponse } from 'next/server'
import { randomBytes, scryptSync, timingSafeEqual } from 'crypto'
import { randomUUID } from 'crypto'
import { getUserByEmail, createSession } from '@/lib/db'
import { signSessionCookie } from '@/lib/session'

function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':')
  const hashBuffer = Buffer.from(hash, 'hex')
  const attempt = scryptSync(password, salt, 64)
  return timingSafeEqual(hashBuffer, attempt)
}

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()
    if (!email || !password) {
      return NextResponse.json({ success: false, error: 'email and password are required' }, { status: 400 })
    }

    const user = getUserByEmail(email.toLowerCase())
    if (!user || !verifyPassword(password, user.password_hash)) {
      return NextResponse.json({ success: false, error: 'Invalid email or password' }, { status: 401 })
    }

    const token = randomBytes(32).toString('hex')
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    createSession(randomUUID(), user.id, token, expiresAt)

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
