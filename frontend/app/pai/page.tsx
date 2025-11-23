'use client'

import { useState, useEffect } from 'react'
import { Shield, Lock, Unlock, Brain, MessageSquare, AlertTriangle, X, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import Footer from '@/components/footer'

interface Decision {
  id: string
  type: 'loan' | 'fraud' | 'offer'
  title: string
  description: string
  status: 'pending' | 'approved' | 'blocked'
}

interface DataType {
  id: string
  name: string
  enabled: boolean
  purpose: string
}

export default function PAIPage() {
  const [decisions, setDecisions] = useState<Decision[]>([
    {
      id: '1',
      type: 'loan',
      title: 'Personal Loan Request',
      description: 'Bank AI recommends ₹2,50,000 loan at 9.5% interest',
      status: 'pending',
    },
    {
      id: '2',
      type: 'fraud',
      title: 'Transaction Alert',
      description: '₹45,000 transaction in Mumbai requires verification',
      status: 'pending',
    },
  ])

  const [dataConsent, setDataConsent] = useState<DataType[]>([
    { id: '1', name: 'Transaction History', enabled: true, purpose: 'Fraud detection & credit scoring' },
    { id: '2', name: 'Location Data', enabled: false, purpose: 'Risk assessment' },
    { id: '3', name: 'Income Details', enabled: true, purpose: 'Loan approval' },
    { id: '4', name: 'Social Connections', enabled: false, purpose: 'Marketing' },
  ])

  const [showExplanation, setShowExplanation] = useState(false)
  const [explanation, setExplanation] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedDecision, setSelectedDecision] = useState<Decision | null>(null)

  const [alert, setAlert] = useState({
    show: false,
    message: 'Bank AI requesting access to Location Data for fraud detection',
  })

  // Show alert after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => setAlert({ ...alert, show: true }), 10000)
    return () => clearTimeout(timer)
  }, [])

  const handleDecision = (id: string, action: 'approve' | 'block') => {
    setDecisions(prev => prev.map(d => 
      d.id === id ? { ...d, status: action === 'approve' ? 'approved' : 'blocked' } : d
    ))
  }

  const toggleConsent = (id: string) => {
    setDataConsent(prev => prev.map(d => 
      d.id === id ? { ...d, enabled: !d.enabled } : d
    ))
  }

  const explainDecision = async (decision: Decision) => {
    setSelectedDecision(decision)
    setShowExplanation(true)
    setIsLoading(true)
    setExplanation('Analyzing decision...')

    // Fallback explanations
    const fallbackExplanations: Record<string, string> = {
      '1': `**What This Means:**
The bank's AI has analyzed your credit history, income, and spending patterns. It recommends approving a ₹2,50,000 personal loan at 9.5% annual interest rate.

**Risk Level:** LOW
Your credit score is good (720+) and you have a stable income history with no recent defaults.

**PAI Recommendation:** APPROVE
This loan offer has favorable terms and your repayment capacity is strong. The 9.5% interest rate is competitive for personal loans in the current market.`,
      '2': `**What This Means:**
A transaction of ₹45,000 was made in Mumbai, which is unusual compared to your typical spending patterns. The bank's fraud detection AI has flagged this for your verification.

**Risk Level:** MEDIUM
The transaction location and amount are outside your normal behavior, but it could be legitimate travel spending.

**PAI Recommendation:** REVIEW
Before approving, verify: Did you make this transaction? Are you currently in Mumbai? If yes, approve. If no, block immediately and report fraud.`
    }

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyBwIoUBnhQEe584YiaE8_3Meq_zCfji0y0`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are a Personal AI Agent protecting a banking customer. Explain this decision in simple language:

Decision Type: ${decision.type}
Title: ${decision.title}
Details: ${decision.description}

Provide:
1. What this decision means (2 sentences)
2. Risk level (low/medium/high) and why (1 sentence)
3. Your recommendation: Approve or Block (1 sentence)

Keep it under 100 words, friendly tone.`
              }]
            }]
          })
        }
      )

      if (!response.ok) {
        throw new Error(`API returned ${response.status}`)
      }

      const data = await response.json()
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text
      
      if (!text) {
        throw new Error('No text in response')
      }
      
      setExplanation(text)
    } catch (error) {
      console.log('Using fallback explanation due to:', error)
      // Use fallback explanation
      const fallback = fallbackExplanations[decision.id] || `**What This Means:**
${decision.description}

**Risk Level:** MEDIUM
This decision requires your review based on current banking policies and your account activity.

**PAI Recommendation:** REVIEW
Take a moment to consider if this aligns with your financial goals and current situation before deciding.`
      
      setExplanation(fallback)
    } finally {
      setIsLoading(false)
    }
  }

  const pendingCount = decisions.filter(d => d.status === 'pending').length
  const enabledCount = dataConsent.filter(d => d.enabled).length

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white pt-28">
      {/* Hero Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary-light/5 to-transparent"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center shadow-lg">
                  <Shield size={32} className="text-white" />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-neutral-900 via-primary to-primary-dark bg-clip-text text-transparent">
                    Your Personal AI Agent
                  </h1>
                  <p className="text-lg text-neutral-600 mt-1">Mediating all banking AI decisions</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-2xl border border-success/20 shadow-lg">
              <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
              <div>
                <p className="text-sm font-bold text-neutral-900">PAI Active</p>
                <p className="text-xs text-neutral-600">Protecting you 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Banner */}
      {alert.show && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <div className="bg-gradient-to-r from-warning/10 to-warning/5 border-l-4 border-warning rounded-xl p-4 shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-warning/20 rounded-xl flex items-center justify-center">
                  <AlertTriangle size={20} className="text-warning" />
                </div>
                <div>
                  <p className="font-bold text-neutral-900 text-sm">New Request</p>
                  <p className="text-sm text-neutral-700">{alert.message}</p>
                </div>
              </div>
              <button
                onClick={() => setAlert({ ...alert, show: false })}
                className="text-neutral-400 hover:text-neutral-600 p-2 hover:bg-neutral-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary-light/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200/50 hover:border-primary/30 transition-all shadow-md hover:shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center">
                  <MessageSquare size={24} className="text-white" />
                </div>
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-bold",
                  pendingCount > 0 ? "bg-warning/20 text-warning" : "bg-success/20 text-success"
                )}>
                  {pendingCount > 0 ? 'Action Required' : 'All Clear'}
                </span>
              </div>
              <p className="text-3xl font-bold text-neutral-900 mb-1">{pendingCount}</p>
              <p className="text-neutral-600 text-sm">Pending Decisions</p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-success/20 to-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200/50 hover:border-success/30 transition-all shadow-md hover:shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-success to-primary rounded-xl flex items-center justify-center">
                  <Lock size={24} className="text-white" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary">
                  {Math.round((enabledCount / dataConsent.length) * 100)}%
                </span>
              </div>
              <p className="text-3xl font-bold text-neutral-900 mb-1">{enabledCount}/{dataConsent.length}</p>
              <p className="text-neutral-600 text-sm">Data Access Active</p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-info/20 to-primary-dark/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200/50 hover:border-info/30 transition-all shadow-md hover:shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-info to-primary-dark rounded-xl flex items-center justify-center">
                  <Shield size={24} className="text-white" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-success/20 text-success">
                  Online
                </span>
              </div>
              <p className="text-3xl font-bold text-neutral-900 mb-1">Active</p>
              <p className="text-neutral-600 text-sm">Protection Status</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* AI Decisions */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-neutral-200/50 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <MessageSquare size={20} className="text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900">AI Decisions</h2>
                  <p className="text-sm text-neutral-600">Review and approve AI actions</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {decisions.map(decision => (
                <div
                  key={decision.id}
                  className={cn(
                    'border-2 rounded-xl p-5 transition-all',
                    decision.status === 'pending' && 'border-warning/50 bg-gradient-to-br from-warning/5 to-warning/10 shadow-sm',
                    decision.status === 'approved' && 'border-success/50 bg-gradient-to-br from-success/5 to-success/10',
                    decision.status === 'blocked' && 'border-error/50 bg-gradient-to-br from-error/5 to-error/10'
                  )}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-neutral-900">{decision.title}</h3>
                        <span className={cn(
                          'px-2.5 py-1 rounded-full text-xs font-bold',
                          decision.status === 'pending' && 'bg-warning text-white',
                          decision.status === 'approved' && 'bg-success text-white',
                          decision.status === 'blocked' && 'bg-error text-white'
                        )}>
                          {decision.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-neutral-600">{decision.description}</p>
                    </div>
                  </div>

                  {decision.status === 'pending' && (
                    <div className="flex gap-2 mt-4 pt-4 border-t border-neutral-200/50">
                      <button
                        onClick={() => handleDecision(decision.id, 'approve')}
                        className="flex-1 px-4 py-2.5 bg-success text-white rounded-lg font-semibold text-sm hover:bg-success/90 transition-colors shadow-md flex items-center justify-center gap-2"
                      >
                        <CheckCircle size={16} /> Approve
                      </button>
                      <button
                        onClick={() => handleDecision(decision.id, 'block')}
                        className="flex-1 px-4 py-2.5 bg-error text-white rounded-lg font-semibold text-sm hover:bg-error/90 transition-colors shadow-md flex items-center justify-center gap-2"
                      >
                        <X size={16} /> Block
                      </button>
                      <button
                        onClick={() => explainDecision(decision)}
                        className="px-4 py-2.5 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary-dark transition-colors shadow-md flex items-center gap-2 whitespace-nowrap"
                      >
                        <Brain size={16} /> Explain
                      </button>
                    </div>
                  )}
                </div>
              ))}

              {pendingCount === 0 && (
                <div className="text-center py-12 bg-gradient-to-br from-success/5 to-primary/5 rounded-xl border border-success/20">
                  <CheckCircle size={56} className="mx-auto mb-3 text-success" />
                  <p className="font-bold text-neutral-900 mb-1">All Caught Up!</p>
                  <p className="text-sm text-neutral-600">No pending decisions at the moment</p>
                </div>
              )}
            </div>
          </div>

          {/* Data Consent */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-neutral-200/50 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center">
                  <Lock size={20} className="text-success" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900">Data Consent</h2>
                  <p className="text-sm text-neutral-600">Control AI data access</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {dataConsent.map(data => (
                <div
                  key={data.id}
                  className={cn(
                    'p-5 rounded-xl border-2 transition-all',
                    data.enabled 
                      ? 'border-success/50 bg-gradient-to-br from-success/5 to-success/10 shadow-sm' 
                      : 'border-neutral-200 bg-neutral-50/50 hover:bg-neutral-100/50'
                  )}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center",
                        data.enabled ? "bg-success/20" : "bg-neutral-200"
                      )}>
                        {data.enabled ? (
                          <Unlock size={16} className="text-success" />
                        ) : (
                          <Lock size={16} className="text-neutral-500" />
                        )}
                      </div>
                      <h3 className="font-bold text-neutral-900">{data.name}</h3>
                    </div>
                    <button
                      onClick={() => toggleConsent(data.id)}
                      className={cn(
                        'relative inline-flex h-7 w-12 items-center rounded-full transition-colors shadow-inner',
                        data.enabled ? 'bg-success' : 'bg-neutral-300'
                      )}
                    >
                      <span
                        className={cn(
                          'inline-block h-5 w-5 transform rounded-full bg-white transition-transform shadow-md',
                          data.enabled ? 'translate-x-6' : 'translate-x-1'
                        )}
                      />
                    </button>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-xs text-neutral-500 font-medium">Purpose:</span>
                    <p className="text-xs text-neutral-600 flex-1">{data.purpose}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light opacity-95"></div>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative text-white rounded-2xl p-10">
            <h2 className="text-3xl font-bold mb-8 text-center">How Your PAI Protects You</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <MessageSquare size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">1. Mediates Decisions</h3>
                <p className="text-sm text-white/90">Every AI decision from the bank must be approved by you through your PAI</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Lock size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">2. Enforces Consent</h3>
                <p className="text-sm text-white/90">You control exactly which data the bank's AI systems can access</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Brain size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">3. Explains Everything</h3>
                <p className="text-sm text-white/90">Click "Explain" on any decision to get a clear, simple explanation from AI</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Explanation Modal */}
      {showExplanation && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl">
            <div className="p-6 border-b border-neutral-200 flex items-center justify-between bg-gradient-to-r from-primary/5 to-primary-light/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <Brain size={20} className="text-white" />
                </div>
                <h2 className="text-xl font-bold text-neutral-900">AI Explanation</h2>
              </div>
              <button
                onClick={() => setShowExplanation(false)}
                className="text-neutral-400 hover:text-neutral-600 p-2 hover:bg-neutral-100 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              {selectedDecision && (
                <div className="mb-5 p-4 bg-gradient-to-br from-neutral-50 to-neutral-100/50 rounded-xl border border-neutral-200">
                  <p className="font-bold text-neutral-900 mb-1">{selectedDecision.title}</p>
                  <p className="text-sm text-neutral-600">{selectedDecision.description}</p>
                </div>
              )}

              <div className="p-5 bg-gradient-to-br from-primary/5 to-primary-light/5 rounded-xl border border-primary/20">
                {isLoading ? (
                  <div className="flex items-center gap-3 text-primary">
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent" />
                    <p className="text-sm font-medium">Generating explanation...</p>
                  </div>
                ) : (
                  <p className="text-sm text-neutral-700 whitespace-pre-line leading-relaxed">{explanation}</p>
                )}
              </div>

              <button
                onClick={() => setShowExplanation(false)}
                className="w-full mt-5 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-colors shadow-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
