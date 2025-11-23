'use client'

import { useState } from 'react'
import { Lock, Unlock, Shield, AlertTriangle, X, Info, Clock, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import Footer from '@/components/footer'

interface ConsentItem {
  id: string
  dataType: string
  description: string
  services: {
    id: string
    name: string
    purpose: string
    enabled: boolean
  }[]
  riskLevel: 'low' | 'medium' | 'high'
  lastAccessed: string
}

interface DataRequest {
  id: string
  service: string
  dataType: string
  purpose: string
  timestamp: string
}

export default function DPCIPage() {
  const [consents, setConsents] = useState<ConsentItem[]>([
    {
      id: '1',
      dataType: 'Transaction History',
      description: 'Your bank transactions from the last 12 months',
      services: [
        { id: '1a', name: 'Fraud Detection', purpose: 'Detect suspicious patterns', enabled: true },
        { id: '1b', name: 'Loan Approval', purpose: 'Assess repayment capacity', enabled: true },
        { id: '1c', name: 'Offers & Rewards', purpose: 'Personalized promotions', enabled: false },
      ],
      riskLevel: 'low',
      lastAccessed: '2 min ago',
    },
    {
      id: '2',
      dataType: 'Location Data',
      description: 'GPS coordinates and travel patterns',
      services: [
        { id: '2a', name: 'Fraud Detection', purpose: 'Verify transaction locations', enabled: false },
        { id: '2b', name: 'Risk Assessment', purpose: 'Travel-based risk scoring', enabled: false },
        { id: '2c', name: 'Marketing', purpose: 'Location-based offers', enabled: false },
      ],
      riskLevel: 'high',
      lastAccessed: 'Never',
    },
    {
      id: '3',
      dataType: 'Income Details',
      description: 'Salary slips and employment information',
      services: [
        { id: '3a', name: 'Loan Approval', purpose: 'Income verification', enabled: true },
        { id: '3b', name: 'Credit Limit', purpose: 'Set credit card limits', enabled: true },
        { id: '3c', name: 'Insurance Pricing', purpose: 'Premium calculation', enabled: false },
      ],
      riskLevel: 'medium',
      lastAccessed: '1 hour ago',
    },
    {
      id: '4',
      dataType: 'Social Connections',
      description: 'Contacts and social media profiles',
      services: [
        { id: '4a', name: 'Referral Programs', purpose: 'Friend recommendations', enabled: false },
        { id: '4b', name: 'Risk Assessment', purpose: 'Social network analysis', enabled: false },
        { id: '4c', name: 'Marketing', purpose: 'Targeted campaigns', enabled: false },
      ],
      riskLevel: 'high',
      lastAccessed: 'Never',
    },
  ])

  const [pendingRequests, setPendingRequests] = useState<DataRequest[]>([
    {
      id: 'req1',
      service: 'Fraud Detection AI',
      dataType: 'Location Data',
      purpose: 'Verify recent ₹45,000 transaction in Mumbai against travel history',
      timestamp: 'Just now',
    },
  ])

  const [showRevokeModal, setShowRevokeModal] = useState(false)
  const [revokeTarget, setRevokeTarget] = useState<{ consentId: string; serviceId: string } | null>(null)
  const [history, setHistory] = useState<string[]>([
    'Enabled Fraud Detection for Transaction History',
    'Disabled Marketing for Location Data',
  ])

  const toggleService = (consentId: string, serviceId: string) => {
    const consent = consents.find(c => c.id === consentId)
    const service = consent?.services.find(s => s.id === serviceId)
    
    if (service?.enabled) {
      // Show confirmation for revocation
      setRevokeTarget({ consentId, serviceId })
      setShowRevokeModal(true)
    } else {
      // Enable immediately
      handleToggle(consentId, serviceId, true)
    }
  }

  const handleToggle = (consentId: string, serviceId: string, enable: boolean) => {
    setConsents(prev => prev.map(consent => {
      if (consent.id === consentId) {
        return {
          ...consent,
          services: consent.services.map(service => 
            service.id === serviceId ? { ...service, enabled: enable } : service
          ),
        }
      }
      return consent
    }))

    const consent = consents.find(c => c.id === consentId)
    const service = consent?.services.find(s => s.id === serviceId)
    if (consent && service) {
      const action = enable ? 'Enabled' : 'Revoked'
      setHistory(prev => [`${action} ${service.name} for ${consent.dataType}`, ...prev.slice(0, 9)])
    }
  }

  const handleRequest = (requestId: string, action: 'approve' | 'deny') => {
    const request = pendingRequests.find(r => r.id === requestId)
    if (request && action === 'approve') {
      // Auto-enable the service
      const consent = consents.find(c => c.dataType === request.dataType)
      if (consent) {
        const service = consent.services.find(s => s.name === request.service)
        if (service) {
          handleToggle(consent.id, service.id, true)
        }
      }
    }
    setPendingRequests(prev => prev.filter(r => r.id !== requestId))
    
    if (request) {
      setHistory(prev => [
        `${action === 'approve' ? 'Approved' : 'Denied'} ${request.service} access to ${request.dataType}`,
        ...prev.slice(0, 9)
      ])
    }
  }

  const totalServices = consents.reduce((acc, c) => acc + c.services.length, 0)
  const enabledServices = consents.reduce((acc, c) => acc + c.services.filter(s => s.enabled).length, 0)
  const highRiskEnabled = consents.filter(c => c.riskLevel === 'high' && c.services.some(s => s.enabled)).length

  return (
    <div className="min-h-screen pt-28">
      {/* Hero Header with Gradient Background */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-primary/10 via-primary-light/5 to-primary-dark/10">
        {/* Animated Background Circles */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-primary-light/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg">
              <Shield size={40} className="text-primary" />
            </div>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-br from-neutral-900 via-primary to-primary-dark bg-clip-text text-transparent">Dynamic Privacy Consent</h1>
              <p className="text-xl text-neutral-600 mt-2">Real-time, granular control over your data</p>
            </div>
          </div>
          
          {/* PAI Active Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 backdrop-blur-sm rounded-full border border-success/30 mt-4">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-success">PAI Actively Monitoring</span>
          </div>
        </div>
      </section>

      {/* Real-time Data Requests - Floating Alert */}
      {pendingRequests.length > 0 && (
        <div className="bg-gradient-to-r from-warning/10 to-warning/5 border-b border-warning/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg">
                <AlertTriangle size={28} className="text-warning" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">🚨 Real-Time Data Access Request</h2>
                {pendingRequests.map(request => (
                  <div key={request.id} className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-3 border border-warning/30 shadow-lg hover:shadow-xl transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="font-bold text-lg text-neutral-900">{request.service} requesting {request.dataType}</p>
                        <p className="text-sm text-neutral-600 mt-2">Purpose: {request.purpose}</p>
                        <p className="text-xs text-neutral-500 mt-3 flex items-center gap-1">
                          <Clock size={12} /> {request.timestamp}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleRequest(request.id, 'approve')}
                        className="flex-1 px-6 py-3 bg-success text-white rounded-xl font-semibold hover:bg-success/90 hover:scale-105 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 whitespace-nowrap"
                      >
                        <CheckCircle size={18} />
                        Approve Access
                      </button>
                      <button
                        onClick={() => handleRequest(request.id, 'deny')}
                        className="flex-1 px-6 py-3 bg-error text-white rounded-xl font-semibold hover:bg-error/90 hover:scale-105 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 whitespace-nowrap"
                      >
                        <X size={18} />
                        Deny Access
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats with Glassmorphic Design */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Shield size={28} className="text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">{enabledServices}/{totalServices}</p>
                <p className="text-neutral-600 text-sm">Services Active</p>
              </div>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-2 mt-3">
              <div 
                className="bg-primary rounded-full h-2 transition-all" 
                style={{ width: `${(enabledServices / totalServices) * 100}%` }}
              ></div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-warning/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-warning/10 rounded-xl">
                <AlertTriangle size={28} className="text-warning" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">{pendingRequests.length}</p>
                <p className="text-neutral-600 text-sm">Pending Requests</p>
              </div>
            </div>
            {pendingRequests.length > 0 && (
              <div className="mt-3 px-3 py-1 bg-warning/10 rounded-lg text-xs font-semibold text-warning inline-block">
                Action Required
              </div>
            )}
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className={cn("p-2 rounded-xl", highRiskEnabled > 0 ? "bg-error/10" : "bg-success/10")}>
                <Lock size={28} className={highRiskEnabled > 0 ? 'text-error' : 'text-success'} />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">{highRiskEnabled}</p>
                <p className="text-neutral-600 text-sm">High-Risk Data Active</p>
              </div>
            </div>
            <div className={cn("mt-3 px-3 py-1 rounded-lg text-xs font-semibold inline-block", 
              highRiskEnabled > 0 ? "bg-error/10 text-error" : "bg-success/10 text-success"
            )}>
              {highRiskEnabled > 0 ? 'Review Recommended' : 'Secure'}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Granular Consent Controls */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-3xl font-bold text-neutral-900 mb-2">Consent Controls</h2>
            <p className="text-neutral-600 mb-6">Manage how each service uses your data</p>
            
            {consents.map(consent => (
              <div key={consent.id} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200 shadow-md hover:shadow-xl transition-all">
                <div className="flex items-start justify-between mb-5">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-neutral-900 mb-2">{consent.dataType}</h3>
                    <p className="text-sm text-neutral-600">{consent.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      'px-4 py-1.5 rounded-full text-xs font-bold shadow-sm',
                      consent.riskLevel === 'low' && 'bg-success/10 text-success border border-success/20',
                      consent.riskLevel === 'medium' && 'bg-warning/10 text-warning border border-warning/20',
                      consent.riskLevel === 'high' && 'bg-error/10 text-error border border-error/20'
                    )}>
                      {consent.riskLevel.toUpperCase()} RISK
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {consent.services.map(service => (
                    <div
                      key={service.id}
                      className={cn(
                        'p-4 rounded-xl border-2 transition-all hover:scale-[1.02]',
                        service.enabled 
                          ? 'border-success/30 bg-gradient-to-r from-success/5 to-success/10 shadow-sm' 
                          : 'border-neutral-200 bg-neutral-50/50 hover:bg-neutral-100/50'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <div className={cn(
                            "p-2 rounded-lg",
                            service.enabled ? "bg-success/10" : "bg-neutral-200"
                          )}>
                            {service.enabled ? (
                              <Unlock size={18} className="text-success" />
                            ) : (
                              <Lock size={18} className="text-neutral-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-neutral-900">{service.name}</p>
                            <p className="text-xs text-neutral-600 mt-0.5">{service.purpose}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleService(consent.id, service.id)}
                          className={cn(
                            'relative inline-flex h-7 w-12 items-center rounded-full transition-all shadow-inner',
                            service.enabled ? 'bg-success' : 'bg-neutral-300'
                          )}
                        >
                          <span
                            className={cn(
                              'inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform',
                              service.enabled ? 'translate-x-6' : 'translate-x-1'
                            )}
                          />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 p-4 bg-gradient-to-r from-neutral-50 to-neutral-100 rounded-xl flex items-center justify-between text-xs">
                  <span className="text-neutral-600 flex items-center gap-1">
                    <Clock size={12} />
                    Last accessed: {consent.lastAccessed}
                  </span>
                  <span className="font-bold text-primary">
                    {consent.services.filter(s => s.enabled).length}/{consent.services.length} services active
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Activity History */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200 shadow-md h-fit sticky top-32">
            <h2 className="text-xl font-bold text-neutral-900 mb-4 flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Clock size={20} className="text-primary" />
              </div>
              Recent Activity
            </h2>

            <div className="space-y-3">
              {history.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 pb-3 border-b border-neutral-100 last:border-0 hover:bg-neutral-50/50 p-2 rounded-lg transition-all">
                  <div className="p-1 bg-success/10 rounded-lg">
                    <CheckCircle size={14} className="text-success flex-shrink-0" />
                  </div>
                  <p className="text-sm text-neutral-700 flex-1">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl border border-primary/20 shadow-sm">
              <div className="flex items-start gap-2">
                <Info size={18} className="text-primary flex-shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-700 leading-relaxed">
                  All consent changes are logged on the immutable blockchain ledger for transparency.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-12 bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white rounded-2xl p-10 shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">How Dynamic Privacy Consent Works</h2>
            <p className="text-white/80 mb-8">Real-time control with instant transparency</p>
            
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <Lock size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Granular Control</h3>
                <p className="text-sm text-white/80">Allow/deny per data type and service</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <Shield size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Service-Specific</h3>
                <p className="text-sm text-white/80">Control how each service uses your data</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <AlertTriangle size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Real-Time Prompts</h3>
                <p className="text-sm text-white/80">Instant alerts when AI requests data</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <X size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Instant Revocation</h3>
                <p className="text-sm text-white/80">Revoke access anytime with one click</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Revoke Confirmation Modal */}
      {showRevokeModal && revokeTarget && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
            <div className="p-6 bg-gradient-to-r from-warning/10 to-warning/5 rounded-t-2xl flex items-center justify-between border-b border-warning/20">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-xl shadow-sm">
                  <AlertTriangle size={24} className="text-warning" />
                </div>
                <h2 className="text-xl font-bold text-neutral-900">Revoke Access?</h2>
              </div>
              <button
                onClick={() => setShowRevokeModal(false)}
                className="text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 p-2 rounded-lg transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <p className="text-neutral-700 mb-6 leading-relaxed">
                Are you sure you want to revoke this service's access? This will take effect immediately.
              </p>

              <div className="p-4 bg-warning/10 rounded-xl border border-warning/20 mb-6">
                <p className="text-sm text-neutral-700 leading-relaxed">
                  <strong className="text-warning">Note:</strong> Revoking access may affect service quality or availability.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowRevokeModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-neutral-200 rounded-xl hover:bg-neutral-50 font-semibold transition-all hover:scale-105"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (revokeTarget) {
                      handleToggle(revokeTarget.consentId, revokeTarget.serviceId, false)
                    }
                    setShowRevokeModal(false)
                    setRevokeTarget(null)
                  }}
                  className="flex-1 px-6 py-3 bg-error text-white rounded-xl hover:bg-error/90 font-semibold transition-all hover:scale-105 shadow-lg"
                >
                  Revoke Access
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
