'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface NavBarProps {
  projectName?: string
}

export default function NavBar({ projectName }: NavBarProps) {
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-[#1e1e2e] bg-[#12121a] sticky top-0 z-50">
      <Link href="/" className="text-xl font-bold text-indigo-400 tracking-tight">MDA</Link>
      {projectName && (
        <span className="text-sm text-[#64748b] font-medium">{projectName}</span>
      )}
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="text-sm text-[#64748b] hover:text-[#f1f5f9] transition-colors">Dashboard</Link>
        <button className="text-[#64748b] hover:text-[#f1f5f9] transition-colors text-lg">⚙</button>
        <button
          onClick={handleLogout}
          className="text-sm text-[#64748b] hover:text-[#f1f5f9] transition-colors"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}
