import { NextRequest, NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('mda_session')?.value
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const meUrl = new URL('/api/auth/me', request.url)
  const res = await fetch(meUrl, {
    headers: { cookie: `mda_session=${token}` },
  })
  const data = await res.json()

  if (!data.success) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!login|api/auth|_next/static|_next/image|favicon.ico).*)'],
}
