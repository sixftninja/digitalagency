'use client'
import { useState } from 'react'

interface Checkpoint {
  id: string
  step_name: string
  status: string
  agent_output: string
  human_notes?: string
}

interface CheckpointGateProps {
  checkpoint: Checkpoint
  onApprove: () => Promise<void>
  onModify: (modified: string) => Promise<void>
  onReject: (reason: string) => Promise<void>
  children?: React.ReactNode
}

export default function CheckpointGate({ checkpoint, onApprove, onModify, onReject, children }: CheckpointGateProps) {
  const [mode, setMode] = useState<'view' | 'modify' | 'reject'>('view')
  const [modifiedOutput, setModifiedOutput] = useState(checkpoint.agent_output)
  const [rejectReason, setRejectReason] = useState('')
  const [loading, setLoading] = useState(false)

  const handle = async (fn: () => Promise<void>) => {
    setLoading(true)
    try { await fn() } finally { setLoading(false) }
  }

  if (checkpoint.status === 'approved') {
    return (
      <div className="border border-[#10b981]/30 bg-[#10b981]/5 rounded-xl p-6">
        <div className="flex items-center gap-2 text-[#10b981] font-medium mb-4">
          <span>✓</span> Approved
        </div>
        {children}
      </div>
    )
  }

  return (
    <div className="border border-[#1e1e2e] bg-[#12121a] rounded-xl p-6 space-y-4">
      <div className="text-sm text-[#64748b] uppercase tracking-wide font-medium">Agent Output — {checkpoint.step_name.replace(/_/g, ' ')}</div>

      {mode === 'view' && (
        <div className="bg-[#0a0a0f] rounded-lg p-4 text-sm text-[#f1f5f9] whitespace-pre-wrap font-mono max-h-96 overflow-y-auto">
          {children ?? checkpoint.agent_output}
        </div>
      )}

      {mode === 'modify' && (
        <textarea
          value={modifiedOutput}
          onChange={e => setModifiedOutput(e.target.value)}
          className="w-full h-64 bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg p-3 text-sm text-[#f1f5f9] font-mono resize-none focus:outline-none focus:border-indigo-500"
        />
      )}

      {mode === 'reject' && (
        <div className="space-y-2">
          <label className="text-sm text-[#64748b]">Reason for rejection</label>
          <textarea
            value={rejectReason}
            onChange={e => setRejectReason(e.target.value)}
            placeholder="Explain what needs to change..."
            className="w-full h-24 bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg p-3 text-sm text-[#f1f5f9] resize-none focus:outline-none focus:border-red-500"
          />
        </div>
      )}

      <div className="flex gap-3 flex-wrap">
        {mode === 'view' && (
          <>
            <div
              onClick={() => !loading && handle(onApprove)}
              className="px-4 py-2 bg-[#10b981] hover:bg-emerald-400 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors"
            >
              {loading ? 'Saving...' : 'Approve'}
            </div>
            <div
              onClick={() => setMode('modify')}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors"
            >
              Modify
            </div>
            <div
              onClick={() => setMode('reject')}
              className="px-4 py-2 bg-red-700 hover:bg-red-600 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors"
            >
              Reject
            </div>
          </>
        )}

        {mode === 'modify' && (
          <>
            <div
              onClick={() => !loading && handle(() => onModify(modifiedOutput))}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors"
            >
              {loading ? 'Saving...' : 'Save & Approve'}
            </div>
            <div onClick={() => setMode('view')} className="px-4 py-2 bg-[#1a1a28] text-[#64748b] rounded-lg text-sm cursor-pointer">Cancel</div>
          </>
        )}

        {mode === 'reject' && (
          <>
            <div
              onClick={() => !loading && rejectReason && handle(() => onReject(rejectReason))}
              className={`px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${rejectReason ? 'bg-red-700 hover:bg-red-600 text-white' : 'bg-[#1a1a28] text-[#64748b] cursor-not-allowed'}`}
            >
              {loading ? 'Saving...' : 'Confirm Reject'}
            </div>
            <div onClick={() => setMode('view')} className="px-4 py-2 bg-[#1a1a28] text-[#64748b] rounded-lg text-sm cursor-pointer">Cancel</div>
          </>
        )}
      </div>
    </div>
  )
}
