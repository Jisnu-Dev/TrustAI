'use client'

import { CheckCircle, Lock, Brain, BarChart3, Users, Zap, Shield, Eye } from 'lucide-react'

export function FeatureSummary() {
  const features = [
    {
      icon: Brain,
      title: 'Explainability',
      description: 'NLG explanations, SHAP contributions, counterfactuals',
      features: ['Natural Language Explanations', 'Interactive Queries', 'What-If Analysis'],
    },
    {
      icon: Lock,
      title: 'Consent Control',
      description: 'Granular data permissions with real-time impact',
      features: ['Consent Matrix', 'Impact Preview', 'Global Withdraw'],
    },
    {
      icon: Shield,
      title: 'Audit & Ledger',
      description: 'Immutable DCA ledger with cryptographic proofs',
      features: ['Decision Ledger', 'Audit Packs', 'Ledger Explorer'],
    },
    {
      icon: BarChart3,
      title: 'Fairness',
      description: 'Automated bias detection across cohorts',
      features: ['Fairness Metrics', 'Bias Alerts', 'Disparate Impact'],
    },
    {
      icon: Users,
      title: 'Human + AI',
      description: 'Hybrid workflows with explainability artifacts',
      features: ['Dispute Form', 'Agent Workspace', 'SLA Tracking'],
    },
    {
      icon: Zap,
      title: 'Personal AI Agent',
      description: 'Fiduciary consent mediator with DCA enforcement',
      features: ['PAI Automation', 'Policy Enforcement', 'Mediation Logs'],
    },
  ]

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, idx) => {
          const Icon = feature.icon
          return (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-neutral-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Icon size={24} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">{feature.title}</h3>
              <p className="text-neutral-600 text-sm mb-4">{feature.description}</p>
              <ul className="space-y-2">
                {feature.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-neutral-700">
                    <CheckCircle size={16} className="text-success flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}
