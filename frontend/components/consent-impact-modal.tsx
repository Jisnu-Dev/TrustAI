'use client'

import { X, AlertCircle, CheckCircle } from 'lucide-react'
import { useState } from 'react'

interface ConsentImpactModalProps {
  isOpen: boolean
  onClose: () => void
  dataType: string
  service: string
  enabled: boolean
  impactDescription: string
  affectedServices: { name: string; impact: string }[]
}

export function ConsentImpactModal({
  isOpen,
  onClose,
  dataType,
  service,
  enabled,
  impactDescription,
  affectedServices,
}: ConsentImpactModalProps) {
  const [confirmed, setConfirmed] = useState(false)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-lg">
        <div className="p-6 border-b border-neutral-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Consent Impact Preview</h2>
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-600">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 p-4 bg-neutral-50 rounded-lg border border-neutral-200">
            <p className="text-sm text-neutral-600 mb-1">You are about to</p>
            <p className="font-semibold text-neutral-900">
              {enabled ? 'Enable' : 'Disable'} {service} for {dataType}
            </p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-neutral-900 mb-3">Impact</h3>
            <p className="text-neutral-700 leading-relaxed">{impactDescription}</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-neutral-900 mb-3">Affected Services</h3>
            <div className="space-y-2">
              {affectedServices.map((affected, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-neutral-50 rounded-lg">
                  <AlertCircle size={16} className="text-warning flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-neutral-900 text-sm">{affected.name}</p>
                    <p className="text-xs text-neutral-600">{affected.impact}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-3 mb-6 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="w-4 h-4 accent-primary rounded"
            />
            <span className="text-sm text-neutral-700">I understand the impact and confirm this change</span>
          </label>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              disabled={!confirmed}
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirm Change
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
