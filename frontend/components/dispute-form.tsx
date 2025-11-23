'use client'

import { useState } from 'react'
import { AlertCircle, Send } from 'lucide-react'

interface DisputeFormProps {
  decisionId: string
  decisionType: string
}

export function DisputeForm({ decisionId, decisionType }: DisputeFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    reason: '',
    explanation: '',
    evidence: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="bg-white rounded-2xl p-8 border border-neutral-200">
      <h2 className="text-2xl font-semibold mb-2">Dispute This Decision</h2>
      <p className="text-neutral-600 mb-6">Submit your dispute and we'll review it with full explainability artifacts</p>

      {submitted && (
        <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-lg flex items-start gap-3">
          <AlertCircle size={20} className="text-success flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-success">Dispute submitted successfully</p>
            <p className="text-sm text-success/80">Support ticket #SUP-2025-001234 created. We'll review within 24 hours.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">
            Decision Reference
          </label>
          <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
            <p className="text-sm text-neutral-600">ID: {decisionId}</p>
            <p className="font-semibold text-neutral-900">{decisionType}</p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">
            Reason for Dispute
          </label>
          <select
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          >
            <option value="">Select a reason...</option>
            <option value="inaccurate-data">Inaccurate data used</option>
            <option value="wrong-decision">Wrong decision outcome</option>
            <option value="bias-concern">Fairness/bias concern</option>
            <option value="missing-info">Important information missing</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">
            Explanation
          </label>
          <textarea
            value={formData.explanation}
            onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
            placeholder="Please explain why you believe this decision is incorrect..."
            rows={5}
            className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">
            Supporting Evidence (Optional)
          </label>
          <textarea
            value={formData.evidence}
            onChange={(e) => setFormData({ ...formData, evidence: e.target.value })}
            placeholder="Attach documents, screenshots, or additional context..."
            rows={3}
            className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="p-4 bg-info/10 rounded-lg border border-info/20 flex gap-3">
          <AlertCircle size={20} className="text-info flex-shrink-0 mt-0.5" />
          <p className="text-sm text-neutral-700">
            Your dispute will be reviewed by a human agent with full access to all explainability artifacts including decision contributions, fairness metrics, and audit logs.
          </p>
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
        >
          <Send size={18} /> Submit Dispute
        </button>
      </form>
    </div>
  )
}
