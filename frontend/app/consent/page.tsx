'use client'

import { useState } from 'react'
import { Toggle } from '@/components/ui/toggle'
import { Info, AlertTriangle, Download, RotateCcw } from 'lucide-react'
import { ConsentImpactModal } from '@/components/consent-impact-modal'
import { PAIMediationPanel } from '@/components/pai-mediation-panel'

interface ConsentItem {
  id: string
  dataType: string
  description: string
  services: { name: string; enabled: boolean }[]
  riskLevel: 'low' | 'medium' | 'high'
  lastUpdated: string
}

export default function ConsentCenter() {
  const [consents, setConsents] = useState<ConsentItem[]>([
    {
      id: '1',
      dataType: 'Transaction History',
      description: 'Your last 12 months of bank transactions',
      services: [
        { name: 'Fraud Detection', enabled: true },
        { name: 'Credit Scoring', enabled: true },
        { name: 'Personalization', enabled: true },
      ],
      riskLevel: 'low',
      lastUpdated: 'Jan 2025',
    },
    {
      id: '2',
      dataType: 'Income Details',
      description: 'Salary slips and employment verification',
      services: [
        { name: 'Loan Approval', enabled: true },
        { name: 'Insurance Pricing', enabled: false },
      ],
      riskLevel: 'medium',
      lastUpdated: 'Jan 2025',
    },
    {
      id: '3',
      dataType: 'Location Data',
      description: 'GPS location and travel patterns',
      services: [
        { name: 'Risk Assessment', enabled: true },
        { name: 'Marketing', enabled: false },
      ],
      riskLevel: 'high',
      lastUpdated: 'Dec 2024',
    },
  ])

  const [impactModal, setImpactModal] = useState<{
    open: boolean
    consentId: string
    serviceIndex: number
  } | null>(null)

  const toggleConsent = (id: string, serviceIndex: number) => {
    setImpactModal({ open: true, consentId: id, serviceIndex })
  }

  const confirmToggle = () => {
    if (!impactModal) return
    
    const { consentId, serviceIndex } = impactModal
    setConsents(
      consents.map((consent) =>
        consent.id === consentId
          ? {
              ...consent,
              services: consent.services.map((service, i) =>
                i === serviceIndex ? { ...service, enabled: !service.enabled } : service
              ),
            }
          : consent
      )
    )
    setImpactModal(null)
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Privacy & Consent Center</h1>
          <p className="text-neutral-600">Manage your data and control which services can use your information</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-neutral-200">
            <p className="text-sm font-medium text-neutral-600 mb-1">Active Consents</p>
            <p className="text-3xl font-bold text-neutral-900">5/6</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-neutral-200">
            <p className="text-sm font-medium text-neutral-600 mb-1">Last Updated</p>
            <p className="text-xl font-semibold text-neutral-900">Jan 10, 2025</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-neutral-200">
            <p className="text-sm font-medium text-neutral-600 mb-1">PAI Status</p>
            <p className="font-semibold text-primary">✓ Active</p>
            <p className="text-xs text-neutral-600 mt-1">Managing your consent</p>
          </div>
        </div>

        {/* Consent Items */}
        <div className="space-y-6 mb-8">
          {consents.map((consent) => (
            <div key={consent.id} className="bg-white rounded-2xl p-8 border border-neutral-200">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">{consent.dataType}</h3>
                  <p className="text-neutral-600 mt-1">{consent.description}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  consent.riskLevel === 'low' ? 'bg-success/10 text-success' :
                  consent.riskLevel === 'medium' ? 'bg-warning/10 text-warning' :
                  'bg-error/10 text-error'
                }`}>
                  {consent.riskLevel.charAt(0).toUpperCase() + consent.riskLevel.slice(1)} Risk
                </span>
              </div>

              <div className="space-y-3">
                {consent.services.map((service, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                    <span className="font-medium text-neutral-900">{service.name}</span>
                    <button
                      onClick={() => toggleConsent(consent.id, idx)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        service.enabled ? 'bg-primary' : 'bg-neutral-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          service.enabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-info/10 rounded-lg flex gap-3">
                <Info size={18} className="text-info flex-shrink-0 mt-0.5" />
                <p className="text-sm text-neutral-700">
                  Disabling these may reduce our ability to detect fraud or provide personalized offers.
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bulk Actions */}
        <div className="bg-white rounded-2xl p-8 border border-neutral-200 mb-8">
          <h2 className="text-xl font-semibold mb-6">Consent Management</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <button className="p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors text-left">
              <RotateCcw size={20} className="text-primary mb-3" />
              <p className="font-medium">Restore Defaults</p>
              <p className="text-sm text-neutral-600 mt-1">Reset to recommended settings</p>
            </button>
            <button className="p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors text-left">
              <Download size={20} className="text-primary mb-3" />
              <p className="font-medium">Download Consent Pack</p>
              <p className="text-sm text-neutral-600 mt-1">Get signed copy of your preferences</p>
            </button>
          </div>
        </div>

        {/* PAI Mediation Panel */}
        <PAIMediationPanel
          enabled={true}
          automationLevel="assisted"
          recentActions={[
            { action: 'Allowed marketing email for seasonal offer', timestamp: '2 hours ago', status: 'allowed' },
            { action: 'Blocked location data for third-party service', timestamp: '1 day ago', status: 'blocked' },
          ]}
        />

        {/* PAI Section */}
        <div className="bg-gradient-to-br from-primary-dark to-primary text-white rounded-2xl p-8">
          <h2 className="text-2xl font-semibold mb-3">Personal AI Agent (PAI)</h2>
          <p className="mb-6 text-white/90">
            Your PAI can automatically manage consent based on your preferences and rules. All decisions are recorded on the immutable ledger.
          </p>
          <button className="px-6 py-2 bg-white text-primary font-semibold rounded-lg hover:bg-neutral-100 transition-colors">
            Configure PAI Rules
          </button>
        </div>

        {/* Impact Modal */}
        {impactModal && (
          <ConsentImpactModal
            isOpen={true}
            onClose={() => setImpactModal(null)}
            dataType={consents.find(c => c.id === impactModal.consentId)?.dataType || ''}
            service={consents.find(c => c.id === impactModal.consentId)?.services[impactModal.serviceIndex]?.name || ''}
            enabled={!(consents.find(c => c.id === impactModal.consentId)?.services[impactModal.serviceIndex]?.enabled || false)}
            impactDescription="Disabling transaction history for fraud detection will reduce our ability to catch suspicious patterns in real-time, potentially delaying fraud alerts by 24-48 hours. However, your data will be protected from this use."
            affectedServices={[
              { name: 'Real-time Fraud Alerts', impact: 'Alerts may be delayed' },
              { name: 'Transaction Anomaly Detection', impact: 'Less effective' },
            ]}
          />
        )}
      </div>
    </div>
  )
}
