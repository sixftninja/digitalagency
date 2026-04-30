import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center">
      <h1 className="text-7xl font-black text-indigo-400 tracking-tighter mb-4">MDA</h1>
      <p className="text-[#64748b] text-xl mb-10">Your SEO team, automated.</p>
      <Link
        href="/projects/new"
        className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white text-lg font-semibold rounded-xl transition-colors"
      >
        Create Project
      </Link>
    </div>
  )
}
