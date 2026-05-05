import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { deleteSession } from '@/lib/db'
import { extractToken } from '@/lib/session'

export async function POST(_req: NextRequest) {
  const cookieStore = cookies()
  const cookieValue = cookieStore.get('mda_session')?.value

  if (cookieValue) {
    const token = extractToken(cookieValue)
    deleteSession(token)
  }

  const response = NextResponse.json({ success: true })
  response.cookies.set('mda_session', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0,
    path: '/',
  })
  return response
}
