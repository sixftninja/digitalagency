'use client'
import { useState } from 'react'

interface AgentRunButtonProps {
  label?: string
  onRun: () => Promise<void>
  disabled?: boolean
}

export default function AgentRunButton({ label = 'Run Agent', onRun, disabled }: AgentRunButtonProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleClick = async () => {
    setLoading(true)
    setError(null)
    try {
      await onRun()
    } catch (e: any) {
      setError(e?.message ?? 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div
        onClick={!loading && !disabled ? handleClick : undefined}
        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer select-none ${
          loading || disabled
            ? 'bg-[#1a1a28] text-[#64748b] cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-500 text-white'
        }`}
      >
        {loading ? (
          <>
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Agent working...
          </>
        ) : label}
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  )
}
