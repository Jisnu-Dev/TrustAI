'use client'

import { CheckCircle, AlertCircle, Zap } from 'lucide-react'

interface ModelVersion {
  id: string
  name: string
  version: string
  status: 'active' | 'staging' | 'deprecated'
  accuracy: number
  fairnessScore: number
  lastUpdated: string
  deployedOn: string
}

interface ModelRegistryProps {
  models: ModelVersion[]
}

export function ModelRegistry({ models }: ModelRegistryProps) {
  return (
    <div className="bg-white rounded-2xl p-8 border border-neutral-200">
      <h2 className="text-2xl font-semibold mb-6">Model Registry & Versions</h2>
      
      <div className="space-y-4">
        {models.map((model) => (
          <div key={model.id} className="border border-neutral-200 rounded-lg p-4 hover:bg-neutral-50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-semibold text-neutral-900">{model.name}</p>
                <p className="text-sm text-neutral-600">Version {model.version}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                model.status === 'active' ? 'bg-success/10 text-success' :
                model.status === 'staging' ? 'bg-info/10 text-info' :
                'bg-neutral-100 text-neutral-600'
              }`}>
                {model.status.charAt(0).toUpperCase() + model.status.slice(1)}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
              <div>
                <p className="text-xs text-neutral-600">Accuracy</p>
                <p className="font-semibold text-neutral-900">{model.accuracy}%</p>
              </div>
              <div>
                <p className="text-xs text-neutral-600">Fairness Score</p>
                <p className="font-semibold text-neutral-900">{model.fairnessScore}%</p>
              </div>
              <div>
                <p className="text-xs text-neutral-600">Last Updated</p>
                <p className="font-semibold text-neutral-900 text-sm">{model.lastUpdated}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-600">Deployed</p>
                <p className="font-semibold text-neutral-900 text-sm">{model.deployedOn}</p>
              </div>
            </div>

            {model.status === 'active' && (
              <button className="text-xs font-medium text-primary hover:text-primary-dark">
                View Performance Metrics →
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
