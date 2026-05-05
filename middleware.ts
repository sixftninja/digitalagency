import { NextRequest, NextResponse } from 'next/server'
import { verifySessionCookie } from '@/lib/session'

export async function middleware(request: NextRequest) {
  const cookieValue = request.cookies.get('mda_session')?.value
  if (!cookieValue) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const token = await verifySessionCookie(cookieValue)
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!login|api/auth|_next/static|_next/image|favicon.ico).*)'],
}
