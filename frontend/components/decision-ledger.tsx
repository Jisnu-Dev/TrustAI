'use client'

import { Copy, Check, ExternalLink } from 'lucide-react'
import { useState } from 'react'

interface LedgerEntry {
  id: string
  timestamp: string
  action: string
  actor: string
  details: string
  ledgerId: string
  status: 'verified' | 'pending'
}

interface DecisionLedgerProps {
  entries: LedgerEntry[]
}

export function DecisionLedger({ entries }: DecisionLedgerProps) {
  const [copied, setCopied] = useState<string | null>(null)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="bg-white rounded-2xl p-8 border border-neutral-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Decision Ledger & Audit Trail</h2>
        <span className="px-3 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
          Immutable Record
        </span>
      </div>

      <div className="space-y-4">
        {entries.map((entry) => (
          <div key={entry.id} className="border border-neutral-200 rounded-lg p-4 hover:bg-neutral-50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <p className="font-semibold text-neutral-900">{entry.action}</p>
                <p className="text-sm text-neutral-600 mt-1">{entry.details}</p>
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                entry.status === 'verified' 
                  ? 'bg-success/10 text-success' 
                  : 'bg-warning/10 text-warning'
              }`}>
                {entry.status === 'verified' ? 'Verified' : 'Pending'}
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-4 text-sm mb-3">
              <div>
                <p className="text-neutral-600">Actor</p>
                <p className="font-medium text-neutral-900">{entry.actor}</p>
              </div>
              <div>
                <p className="text-neutral-600">Timestamp</p>
                <p className="font-medium text-neutral-900">{entry.timestamp}</p>
              </div>
              <div>
                <p className="text-neutral-600">Ledger ID</p>
                <p className="font-mono text-neutral-900 text-xs truncate">{entry.ledgerId}</p>
              </div>
            </div>

            <div className="flex gap-2 pt-3 border-t border-neutral-200">
              <button
                onClick={() => copyToClipboard(entry.ledgerId, entry.id)}
                className="flex items-center gap-2 text-xs font-medium text-primary hover:text-primary-dark transition-colors"
              >
                {copied === entry.id ? (
                  <>
                    <Check size={14} /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} /> Copy ID
                  </>
                )}
              </button>
              <button className="flex items-center gap-2 text-xs font-medium text-primary hover:text-primary-dark transition-colors">
                <ExternalLink size={14} /> Verify on Ledger
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
