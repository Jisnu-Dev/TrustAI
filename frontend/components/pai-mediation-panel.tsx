'use client'

import { Zap, ShieldCheck, AlertCircle, ToggleLeft, ToggleRight } from 'lucide-react'
import { useState } from 'react'

interface PAIMediationPanelProps {
  enabled: boolean
  automationLevel: 'manual' | 'assisted' | 'automatic'
  recentActions: { action: string; timestamp: string; status: 'blocked' | 'allowed' | 'prompted' }[]
}

export function PAIMediationPanel({
  enabled: initialEnabled,
  automationLevel,
  recentActions,
}: PAIMediationPanelProps) {
  const [enabled, setEnabled] = useState(initialEnabled)
  const [showSettings, setShowSettings] = useState(false)

  return (
    <div className="bg-white rounded-2xl p-8 border border-neutral-200">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Personal AI Agent (PAI)</h2>
          <p className="text-neutral-600">Your consent manager and decision mediator</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setEnabled(!enabled)}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              enabled ? 'bg-success' : 'bg-neutral-300'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                enabled ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
          <span className="text-sm font-medium text-neutral-600">{enabled ? 'Active' : 'Inactive'}</span>
        </div>
      </div>

      {enabled && (
        <div className="space-y-6">
          <div className="p-4 bg-primary/10 rounded-lg border border-primary/20 flex gap-3">
            <ShieldCheck size={20} className="text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-neutral-900">PAI is monitoring all AI actions</p>
              <p className="text-sm text-neutral-700 mt-1">Your rules are enforced and all decisions logged on the immutable ledger.</p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-neutral-900">Automation Level</h3>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="text-sm text-primary hover:text-primary-dark font-medium"
              >
                {showSettings ? 'Hide' : 'Configure'} Settings
              </button>
            </div>
            <div className="inline-block px-4 py-2 bg-neutral-100 text-neutral-900 rounded-lg font-medium text-sm capitalize">
              {automationLevel === 'manual' && 'Manual - I approve all actions'}
              {automationLevel === 'assisted' && 'Assisted - Ask me for sensitive actions'}
              {automationLevel === 'automatic' && 'Automatic - Follow my rules silently'}
            </div>
          </div>

          {recentActions.length > 0 && (
            <div>
              <h3 className="font-semibold text-neutral-900 mb-3">Recent Mediations</h3>
              <div className="space-y-2">
                {recentActions.map((action, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg border border-neutral-200">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-neutral-900">{action.action}</p>
                      <p className="text-xs text-neutral-600">{action.timestamp}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      action.status === 'blocked' ? 'bg-error/10 text-error' :
                      action.status === 'allowed' ? 'bg-success/10 text-success' :
                      'bg-info/10 text-info'
                    }`}>
                      {action.status.charAt(0).toUpperCase() + action.status.slice(1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!enabled && (
        <div className="p-4 bg-warning/10 rounded-lg border border-warning/20 flex gap-3">
          <AlertCircle size={20} className="text-warning flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-neutral-900">PAI is inactive</p>
            <p className="text-sm text-neutral-700 mt-1">Enable PAI to automatically enforce your consent rules and mediate AI actions.</p>
          </div>
        </div>
      )}
    </div>
  )
}
