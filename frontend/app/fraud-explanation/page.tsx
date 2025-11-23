'use client'

import { useState } from 'react'
import { Shield, AlertTriangle, CheckCircle, XCircle, Clock, MapPin, CreditCard, DollarSign, Phone, Mail, Brain, TrendingUp, X, Info } from 'lucide-react'
import { cn } from '@/lib/utils'
import Footer from '@/components/footer'

interface FraudAlert {
  id: string
  timestamp: string
  type: 'blocked' | 'flagged' | 'resolved'
  severity: 'high' | 'medium' | 'low'
  title: string
  description: string
  signals: Signal[]
  transaction?: Transaction
  restoreSteps?: string[]
  aiExplanation?: string
}

interface Signal {
  name: string
  value: string
  risk: 'high' | 'medium' | 'low'
  weight: number
  description: string
}

interface Transaction {
  amount: string
  merchant: string
  location: string
  time: string
  method: string
}

export default function FraudExplanationPage() {
  const [selectedAlert, setSelectedAlert] = useState<FraudAlert | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [restoringAccess, setRestoringAccess] = useState(false)
  const [accessRestored, setAccessRestored] = useState(false)

  const alerts: FraudAlert[] = [
    {
      id: '1',
      timestamp: '2025-01-15 18:42:33',
      type: 'blocked',
      severity: 'high',
      title: 'Card Blocked: Suspicious International Activity',
      description: 'Your card was blocked due to unusual international transactions in Dubai',
      signals: [
        {
          name: 'Unusual Location',
          value: 'Dubai, UAE',
          risk: 'high',
          weight: 40,
          description: 'Transaction from location never visited before with no travel alert set',
        },
        {
          name: 'Transaction Volume',
          value: '₹2.3L in 24hrs',
          risk: 'high',
          weight: 35,
          description: 'Transaction volume 500% higher than your average daily spending',
        },
        {
          name: 'Time Pattern',
          value: '2-4 AM IST',
          risk: 'medium',
          weight: 20,
          description: 'Transactions during hours when you typically do not spend',
        },
        {
          name: 'No Travel Alert',
          value: 'Not Set',
          risk: 'medium',
          weight: 5,
          description: 'No travel notification was set for this destination',
        },
      ],
      transaction: {
        amount: '₹87,500',
        merchant: 'Luxury Mall Dubai',
        location: 'Dubai, UAE',
        time: '2:34 AM IST',
        method: 'Contactless Payment',
      },
      restoreSteps: [
        'Verify your identity via OTP to mobile +91-98XX-XX5678',
        'Confirm you authorized these transactions in Dubai',
        'Set a travel alert for your current location',
        'Card will be unblocked within 5 minutes after verification',
      ],
      aiExplanation: 'Our AI detected this as potential card fraud because: (1) You have never made transactions from Dubai before, (2) The spending amount was 5x your normal daily limit, (3) Transactions occurred at unusual hours (2-4 AM), and (4) No travel alert was set. These patterns match 94% of fraudulent card usage cases in our database.',
    },
    {
      id: '2',
      timestamp: '2025-01-14 14:22:18',
      type: 'flagged',
      severity: 'medium',
      title: 'Transaction Flagged: High-Risk Merchant',
      description: 'Online purchase from merchant with elevated fraud rates held for review',
      signals: [
        {
          name: 'Merchant Risk Score',
          value: '12% Fraud Rate',
          risk: 'high',
          weight: 50,
          description: 'TechGadgets Online has 12% transaction dispute rate - significantly above 2% industry average',
        },
        {
          name: 'First-time Merchant',
          value: 'New Vendor',
          risk: 'medium',
          weight: 25,
          description: 'You have never purchased from this merchant before',
        },
        {
          name: 'Purchase Amount',
          value: '₹85,000',
          risk: 'medium',
          weight: 20,
          description: 'Amount is 3x higher than your average online purchase (₹28,000)',
        },
        {
          name: 'Your History',
          value: '0 Disputes',
          risk: 'low',
          weight: 5,
          description: 'You have a clean transaction history with no past disputes',
        },
      ],
      transaction: {
        amount: '₹85,000',
        merchant: 'TechGadgets Online',
        location: 'Online Purchase',
        time: '2:22 PM IST',
        method: 'Credit Card',
      },
      restoreSteps: [
        'Confirm this purchase via SMS link sent to your mobile',
        'Verify merchant details and order confirmation',
        'Transaction will be approved within 2 hours if confirmed',
        'Contact merchant directly if order seems suspicious',
      ],
      aiExplanation: 'The AI flagged this transaction because the merchant "TechGadgets Online" has a 12% fraud dispute rate (6x higher than normal). Combined with this being your first purchase from them and the high amount (₹85,000), the system requested manual verification to protect you from potential fraud.',
    },
    {
      id: '3',
      timestamp: '2025-01-12 09:15:42',
      type: 'resolved',
      severity: 'low',
      title: 'False Alarm: Subscription Payment Cleared',
      description: 'Recurring charge initially flagged but verified as legitimate subscription',
      signals: [
        {
          name: 'Unusual Category',
          value: 'Software/SaaS',
          risk: 'low',
          weight: 35,
          description: 'Subscription to software service - category you rarely use',
        },
        {
          name: 'New Merchant',
          value: 'Adobe Creative Cloud',
          risk: 'low',
          weight: 30,
          description: 'First transaction with this merchant',
        },
        {
          name: 'Auto-renewal',
          value: 'Recurring Payment',
          risk: 'low',
          weight: 20,
          description: 'Set up as recurring charge without prior notification',
        },
        {
          name: 'Amount Pattern',
          value: '₹4,999/month',
          risk: 'low',
          weight: 15,
          description: 'Monthly charge detected - typical subscription pattern',
        },
      ],
      transaction: {
        amount: '₹4,999',
        merchant: 'Adobe Creative Cloud',
        location: 'Online - USA',
        time: '9:12 AM IST',
        method: 'Auto-debit',
      },
      aiExplanation: 'This was initially flagged because it was a new recurring charge from an international merchant in a category you rarely use. However, after reviewing the merchant reputation (Adobe - highly trusted) and the standard subscription pattern, the AI cleared it as legitimate.',
    },
    {
      id: '4',
      timestamp: '2025-01-08 22:48:19',
      type: 'blocked',
      severity: 'high',
      title: 'ATM Withdrawal Blocked: Velocity Check Failed',
      description: 'Multiple ATM withdrawal attempts blocked due to rapid succession',
      signals: [
        {
          name: 'Rapid Attempts',
          value: '4 attempts in 15 min',
          risk: 'high',
          weight: 45,
          description: 'Multiple ATM withdrawal attempts in quick succession - common fraud pattern',
        },
        {
          name: 'Different Locations',
          value: '3 different ATMs',
          risk: 'high',
          weight: 35,
          description: 'Attempts at 3 different ATM locations 5km apart within 15 minutes',
        },
        {
          name: 'Time of Day',
          value: '10:45 PM',
          risk: 'medium',
          weight: 15,
          description: 'Late night activity - higher risk time period',
        },
        {
          name: 'Withdrawal Amount',
          value: '₹40,000 total',
          risk: 'medium',
          weight: 5,
          description: 'Total attempted withdrawal exceeds daily limit',
        },
      ],
      transaction: {
        amount: '₹10,000 each',
        merchant: 'Various ATMs',
        location: 'Mumbai (3 locations)',
        time: '10:45 PM IST',
        method: 'ATM Withdrawal',
      },
      restoreSteps: [
        'Call our 24/7 fraud hotline: 1800-XXX-XXXX',
        'Verify your current location and recent ATM usage',
        'Set a new ATM PIN for security',
        'Daily ATM limit will be restored after verification',
      ],
      aiExplanation: 'The AI blocked these withdrawals because: (1) Multiple ATM attempts in rapid succession across different locations is a classic card-cloning fraud pattern, (2) Physical distance between ATMs (5km) impossible to travel in 15 minutes, (3) Late night timing matches 78% of ATM fraud cases. This was likely unauthorized access to your card.',
    },
  ]

  const handleViewDetails = (alert: FraudAlert) => {
    setSelectedAlert(alert)
    setShowModal(true)
    setAccessRestored(false)
  }

  const handleRestoreAccess = () => {
    setRestoringAccess(true)
    setTimeout(() => {
      setRestoringAccess(false)
      setAccessRestored(true)
    }, 2000)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-error text-white'
      case 'medium': return 'bg-warning text-white'
      case 'low': return 'bg-info text-white'
      default: return 'bg-neutral-500 text-white'
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'text-error'
      case 'medium': return 'text-warning'
      case 'low': return 'text-info'
      default: return 'text-neutral-500'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'blocked': return <XCircle size={28} className="text-error" />
      case 'flagged': return <AlertTriangle size={28} className="text-warning" />
      case 'resolved': return <CheckCircle size={28} className="text-success" />
      default: return <Shield size={28} />
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'blocked': return 'BLOCKED'
      case 'flagged': return 'UNDER REVIEW'
      case 'resolved': return 'RESOLVED'
      default: return type.toUpperCase()
    }
  }

  return (
    <div className="min-h-screen pt-28">
      {/* Hero Header with Gradient Background */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-error/10 via-warning/5 to-error/10">
        {/* Animated Background Circles */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-72 h-72 bg-error/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-warning/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg">
              <Shield size={40} className="text-error" />
            </div>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-br from-neutral-900 via-error to-warning bg-clip-text text-transparent">Fraud Explanation Center</h1>
              <p className="text-xl text-neutral-600 mt-2">Understand why transactions were blocked and how to restore access</p>
            </div>
          </div>
          
          {/* Protection Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 backdrop-blur-sm rounded-full border border-success/30 mt-4">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-success">24/7 Fraud Protection Active</span>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats with Glassmorphic Design */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-error/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-error/10 rounded-xl">
                <XCircle size={28} className="text-error" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">
                  {alerts.filter(a => a.type === 'blocked').length}
                </p>
                <p className="text-neutral-600 text-sm">Blocked</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-warning/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-warning/10 rounded-xl">
                <AlertTriangle size={28} className="text-warning" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">
                  {alerts.filter(a => a.type === 'flagged').length}
                </p>
                <p className="text-neutral-600 text-sm">Under Review</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-success/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-success/10 rounded-xl">
                <CheckCircle size={28} className="text-success" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">
                  {alerts.filter(a => a.type === 'resolved').length}
                </p>
                <p className="text-neutral-600 text-sm">Resolved</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Shield size={28} className="text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">98.7%</p>
                <p className="text-neutral-600 text-sm">Detection Rate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts List */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-neutral-200 shadow-md">
          <h2 className="text-3xl font-bold text-neutral-900 mb-2">Recent Fraud Alerts</h2>
          <p className="text-neutral-600 mb-6">Click on any alert to view detailed analysis and resolution steps</p>

          <div className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="border-2 border-neutral-200 rounded-xl p-6 hover:border-primary hover:shadow-lg transition-all cursor-pointer bg-white"
                onClick={() => handleViewDetails(alert)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="p-2 bg-white rounded-xl shadow-sm">
                      {getTypeIcon(alert.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-neutral-900">{alert.title}</h3>
                        <span className={cn('px-3 py-1.5 rounded-full text-xs font-bold shadow-sm', getSeverityColor(alert.severity))}>
                          {alert.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-neutral-600 mb-3 leading-relaxed">{alert.description}</p>
                      <div className="flex items-center gap-4 text-sm text-neutral-500">
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {alert.timestamp}
                        </span>
                        <span className="flex items-center gap-1">
                          <Brain size={14} />
                          {alert.signals.length} signals detected
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className={cn(
                    'px-4 py-2 rounded-xl font-bold text-sm shadow-sm',
                    alert.type === 'blocked' ? 'bg-error text-white' :
                    alert.type === 'flagged' ? 'bg-warning text-white' :
                    'bg-success text-white'
                  )}>
                    {getTypeLabel(alert.type)}
                  </span>
                </div>

                {alert.transaction && (
                  <div className="mt-4 p-4 bg-gradient-to-r from-neutral-50 to-neutral-100 rounded-xl border border-neutral-200 shadow-sm">
                    <p className="text-xs text-neutral-600 mb-3 font-semibold">Transaction Details:</p>
                    <div className="grid md:grid-cols-5 gap-3 text-sm">
                      <div>
                        <span className="text-neutral-600">Amount:</span>
                        <p className="font-bold text-primary">{alert.transaction.amount}</p>
                      </div>
                      <div>
                        <span className="text-neutral-600">Merchant:</span>
                        <p className="font-bold">{alert.transaction.merchant}</p>
                      </div>
                      <div>
                        <span className="text-neutral-600">Location:</span>
                        <p className="font-bold">{alert.transaction.location}</p>
                      </div>
                      <div>
                        <span className="text-neutral-600">Time:</span>
                        <p className="font-bold">{alert.transaction.time}</p>
                      </div>
                      <div>
                        <span className="text-neutral-600">Method:</span>
                        <p className="font-bold">{alert.transaction.method}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* How to Prevent */}
        <div className="mt-12 bg-gradient-to-br from-error via-warning to-error text-white rounded-2xl p-10 shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">How to Prevent False Alarms</h2>
            <p className="text-white/80 mb-8">Simple steps to avoid unnecessary transaction blocks</p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <MapPin size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Set Travel Alerts</h3>
                <p className="text-sm text-white/80">Notify us before traveling internationally to avoid card blocks</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <Phone size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Keep Contact Updated</h3>
                <p className="text-sm text-white/80">Ensure your mobile number is current for instant verification</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <CreditCard size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Review Regularly</h3>
                <p className="text-sm text-white/80">Check your transactions weekly to catch fraud early</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {showModal && selectedAlert && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full my-8 max-h-[90vh] flex flex-col shadow-2xl">
            <div className="p-6 bg-gradient-to-r from-error/10 to-warning/10 rounded-t-2xl flex items-center justify-between flex-shrink-0 border-b border-error/20">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-xl shadow-sm">
                  {getTypeIcon(selectedAlert.type)}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900">{selectedAlert.title}</h2>
                  <p className="text-sm text-neutral-600 mt-1">{selectedAlert.timestamp}</p>
                </div>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 p-2 rounded-lg transition-all flex-shrink-0"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {/* AI Explanation */}
              {selectedAlert.aiExplanation && (
                <div className="p-5 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl border-2 border-primary/20 shadow-sm">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Brain size={24} className="text-primary flex-shrink-0" />
                    </div>
                    <h3 className="font-bold text-neutral-900 text-lg">AI Explanation</h3>
                  </div>
                  <p className="text-sm text-neutral-700 leading-relaxed">{selectedAlert.aiExplanation}</p>
                </div>
              )}

              {/* Suspicious Signals */}
              <div>
                <h3 className="text-lg font-bold text-neutral-900 mb-3">Suspicious Signals Detected</h3>
                <div className="space-y-3">
                  {selectedAlert.signals.map((signal, idx) => (
                    <div
                      key={idx}
                      className="border-2 border-neutral-200 rounded-xl p-4 hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-bold text-neutral-900">{signal.name}</h4>
                            <span className={cn('text-xs font-bold px-2 py-1 rounded-lg', 
                              signal.risk === 'high' ? 'bg-error/10 text-error' :
                              signal.risk === 'medium' ? 'bg-warning/10 text-warning' :
                              'bg-info/10 text-info'
                            )}>
                              {signal.risk.toUpperCase()} RISK
                            </span>
                          </div>
                          <p className="text-lg font-bold text-primary mb-2">{signal.value}</p>
                          <p className="text-sm text-neutral-600 leading-relaxed">{signal.description}</p>
                        </div>
                        <div className="text-right ml-4">
                          <p className="text-2xl font-bold text-neutral-900">{signal.weight}%</p>
                          <p className="text-xs text-neutral-600">Impact</p>
                        </div>
                      </div>
                      <div className="w-full h-2.5 bg-neutral-200 rounded-full overflow-hidden mt-2 shadow-inner">
                        <div
                          className={cn(
                            'h-full transition-all duration-500',
                            signal.risk === 'high' ? 'bg-error' :
                            signal.risk === 'medium' ? 'bg-warning' :
                            'bg-info'
                          )}
                          style={{ width: `${signal.weight}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Transaction Details */}
              {selectedAlert.transaction && (
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-3">Transaction Details</h3>
                  <div className="border-2 border-neutral-200 rounded-xl p-5 space-y-3 bg-gradient-to-r from-neutral-50 to-neutral-100 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                        <DollarSign size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-neutral-600">Amount</p>
                        <p className="font-bold text-neutral-900">{selectedAlert.transaction.amount}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                        <CreditCard size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-neutral-600">Merchant</p>
                        <p className="font-bold text-neutral-900">{selectedAlert.transaction.merchant}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                        <MapPin size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-neutral-600">Location</p>
                        <p className="font-bold text-neutral-900">{selectedAlert.transaction.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                        <Clock size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-neutral-600">Time</p>
                        <p className="font-bold text-neutral-900">{selectedAlert.transaction.time}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Restore Access */}
              {selectedAlert.restoreSteps && selectedAlert.type !== 'resolved' && (
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-3">How to Restore Access</h3>
                  {accessRestored ? (
                    <div className="p-6 bg-gradient-to-r from-success/5 to-success/10 rounded-xl border-2 border-success text-center shadow-sm">
                      <CheckCircle size={64} className="text-success mx-auto mb-4" />
                      <h4 className="text-xl font-bold text-success mb-2">Access Restored!</h4>
                      <p className="text-neutral-600">Your card has been unblocked and is ready to use.</p>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-2 mb-4">
                        {selectedAlert.restoreSteps.map((step, idx) => (
                          <div key={idx} className="flex items-start gap-3 p-4 bg-gradient-to-r from-neutral-50 to-neutral-100 rounded-xl shadow-sm">
                            <div className="flex-shrink-0 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold shadow-sm">
                              {idx + 1}
                            </div>
                            <p className="text-sm text-neutral-700">{step}</p>
                          </div>
                        ))}
                      </div>
                      <button
                        onClick={handleRestoreAccess}
                        disabled={restoringAccess}
                        className="w-full px-6 py-3 bg-success text-white rounded-xl font-semibold hover:bg-success/90 hover:scale-105 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-lg"
                      >
                        {restoringAccess ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                            Verifying...
                          </>
                        ) : (
                          <>
                            <CheckCircle size={20} />
                            Start Verification Process
                          </>
                        )}
                      </button>
                    </>
                  )}
                </div>
              )}

              {selectedAlert.type === 'resolved' && (
                <div className="p-5 bg-gradient-to-r from-success/5 to-success/10 rounded-xl border-2 border-success flex items-center gap-3 shadow-sm">
                  <div className="p-2 bg-success/10 rounded-lg">
                    <CheckCircle size={24} className="text-success" />
                  </div>
                  <div>
                    <p className="font-bold text-success text-lg">This alert has been resolved</p>
                    <p className="text-sm text-neutral-600">No further action needed</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-neutral-200 flex gap-3 flex-shrink-0">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-6 py-3 bg-neutral-200 text-neutral-900 rounded-xl font-semibold hover:bg-neutral-300 hover:scale-105 transition-all"
              >
                Close
              </button>
              <button className="flex-1 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark hover:scale-105 transition-all flex items-center justify-center gap-2 shadow-lg">
                <Phone size={20} />
                Call Support
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
