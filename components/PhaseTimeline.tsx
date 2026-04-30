'use client'

const PHASES = [
  { key: 'form1', label: 'Form 1' },
  { key: 'execution_direction', label: 'Direction' },
  { key: 'research', label: 'Research' },
  { key: 'strategy', label: 'Strategy' },
  { key: 'content', label: 'Content' },
  { key: 'form2', label: 'Form 2' },
  { key: 'monitoring', label: 'Monitoring' },
]

interface PhaseTimelineProps {
  currentPhase: string
}

export default function PhaseTimeline({ currentPhase }: PhaseTimelineProps) {
  const currentIdx = PHASES.findIndex(p => p.key === currentPhase)

  return (
    <div className="flex items-center gap-0 overflow-x-auto py-4 px-6">
      {PHASES.map((phase, i) => {
        const isActive = phase.key === currentPhase
        const isDone = i < currentIdx
        return (
          <div key={phase.key} className="flex items-center">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${
              isActive
                ? 'bg-indigo-600 text-white'
                : isDone
                  ? 'bg-[#1a1a28] text-[#10b981]'
                  : 'bg-[#12121a] text-[#64748b]'
            }`}>
              {isDone && <span>✓</span>}
              {phase.label}
            </div>
            {i < PHASES.length - 1 && (
              <div className={`w-6 h-px mx-1 ${isDone ? 'bg-[#10b981]' : 'bg-[#1e1e2e]'}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}
