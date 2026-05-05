'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()

  const [signupEmail, setSignupEmail] = useState('')
  const [signupCode, setSignupCode] = useState('')
  const [signupPassword, setSignupPassword] = useState('')
  const [signupConfirm, setSignupConfirm] = useState('')
  const [signupError, setSignupError] = useState('')
  const [signupLoading, setSignupLoading] = useState(false)

  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setSignupError('')
    if (signupPassword !== signupConfirm) {
      setSignupError('Passwords do not match')
      return
    }
    setSignupLoading(true)
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: signupEmail, invite_code: signupCode, password: signupPassword }),
      })
      const data = await res.json()
      if (data.success) {
        router.push('/dashboard')
      } else {
        setSignupError(data.error ?? 'Sign up failed')
      }
    } catch {
      setSignupError('Network error')
    } finally {
      setSignupLoading(false)
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoginError('')
    setLoginLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      })
      const data = await res.json()
      if (data.success) {
        router.push('/dashboard')
      } else {
        setLoginError(data.error ?? 'Login failed')
      }
    } catch {
      setLoginError('Network error')
    } finally {
      setLoginLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#f1f5f9] flex flex-col items-center justify-center px-4">
      <div className="mb-10 text-center">
        <span className="text-3xl font-bold text-indigo-400 tracking-tight">MDA</span>
        <p className="text-sm text-[#64748b] mt-1">Marketing Decision Agent</p>
      </div>

      <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Sign Up */}
        <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#f1f5f9] mb-5">Sign Up</h2>
          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs text-[#64748b] mb-1">Email</label>
              <input
                type="email"
                value={signupEmail}
                onChange={e => setSignupEmail(e.target.value)}
                required
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm text-[#f1f5f9] focus:outline-none focus:border-indigo-500"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs text-[#64748b] mb-1">Invite Code</label>
              <input
                type="text"
                value={signupCode}
                onChange={e => setSignupCode(e.target.value)}
                required
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm text-[#f1f5f9] focus:outline-none focus:border-indigo-500"
                placeholder="MDA-XXXX-2026"
              />
            </div>
            <div>
              <label className="block text-xs text-[#64748b] mb-1">Password</label>
              <input
                type="password"
                value={signupPassword}
                onChange={e => setSignupPassword(e.target.value)}
                required
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm text-[#f1f5f9] focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs text-[#64748b] mb-1">Confirm Password</label>
              <input
                type="password"
                value={signupConfirm}
                onChange={e => setSignupConfirm(e.target.value)}
                required
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm text-[#f1f5f9] focus:outline-none focus:border-indigo-500"
              />
            </div>
            {signupError && <p className="text-red-400 text-xs">{signupError}</p>}
            <button
              type="submit"
              disabled={signupLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium rounded-lg px-4 py-2 transition-colors"
            >
              {signupLoading ? 'Creating account…' : 'Sign Up'}
            </button>
          </form>
        </div>

        {/* Login */}
        <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#f1f5f9] mb-5">Login</h2>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs text-[#64748b] mb-1">Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={e => setLoginEmail(e.target.value)}
                required
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm text-[#f1f5f9] focus:outline-none focus:border-indigo-500"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs text-[#64748b] mb-1">Password</label>
              <input
                type="password"
                value={loginPassword}
                onChange={e => setLoginPassword(e.target.value)}
                required
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm text-[#f1f5f9] focus:outline-none focus:border-indigo-500"
              />
            </div>
            {loginError && <p className="text-red-400 text-xs">{loginError}</p>}
            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium rounded-lg px-4 py-2 transition-colors mt-auto"
            >
              {loginLoading ? 'Logging in…' : 'Login'}
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}
