'use client'

import { AlertTriangle, TrendingUp, Download, BarChart3 } from 'lucide-react'

interface BiasMetric {
  cohort: string
  fpRate: number
  fnRate: number
  disparity: number
}

interface BiasDetectionCardProps {
  metrics: BiasMetric[]
  overallStatus: 'pass' | 'warning' | 'fail'
  explanation: string
}

export function BiasDetectionCard({ metrics, overallStatus, explanation }: BiasDetectionCardProps) {
  const statusColor = {
    pass: 'success',
    warning: 'warning',
    fail: 'error',
  }[overallStatus]

  return (
    <div className="bg-white rounded-2xl p-8 border border-neutral-200">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Fairness & Bias Detection</h2>
          <p className="text-neutral-600">AI decision audited for disparate impact</p>
        </div>
        <div className={`px-4 py-2 rounded-lg font-semibold text-sm ${
          overallStatus === 'pass' ? 'bg-success/10 text-success' :
          overallStatus === 'warning' ? 'bg-warning/10 text-warning' :
          'bg-error/10 text-error'
        }`}>
          {overallStatus === 'pass' ? 'Pass' : overallStatus === 'warning' ? 'Warning' : 'Alert'}
        </div>
      </div>

      <div className="mb-6 p-4 bg-neutral-50 rounded-lg border border-neutral-200">
        <p className="text-neutral-700 leading-relaxed">{explanation}</p>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold text-neutral-900 mb-4">Fairness by Demographics</h3>
        <div className="space-y-3">
          {metrics.map((metric, idx) => (
            <div key={idx} className="border border-neutral-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="font-medium text-neutral-900">{metric.cohort}</p>
                <span className="text-xs font-medium text-neutral-600">Disparity: {metric.disparity}%</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-neutral-50 p-2 rounded">
                  <p className="text-neutral-600">False Positive Rate</p>
                  <p className="font-semibold text-neutral-900">{metric.fpRate}%</p>
                </div>
                <div className="bg-neutral-50 p-2 rounded">
                  <p className="text-neutral-600">False Negative Rate</p>
                  <p className="font-semibold text-neutral-900">{metric.fnRate}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button className="flex items-center gap-2 px-4 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors text-sm font-medium">
          <Download size={16} /> Download Report
        </button>
        <button className="flex items-center gap-2 px-4 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors text-sm font-medium">
          <BarChart3 size={16} /> View Details
        </button>
      </div>
    </div>
  )
}
