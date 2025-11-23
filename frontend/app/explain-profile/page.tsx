'use client'

import { useState } from 'react'
import { User, AlertTriangle, TrendingUp, Shield, Database, Edit3, CheckCircle, X, Info } from 'lucide-react'
import { cn } from '@/lib/utils'
import Footer from '@/components/footer'

interface ProfileInsight {
  category: string
  value: string | number
  confidence: number
  source: string
  isCorrect: boolean | null
}

export default function ExplainProfilePage() {
  const [riskScore, setRiskScore] = useState(72)
  const [showFeedbackModal, setShowFeedbackModal] = useState(false)
  const [selectedInsight, setSelectedInsight] = useState<ProfileInsight | null>(null)
  const [feedbackText, setFeedbackText] = useState('')
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false)

  const [insights, setInsights] = useState<ProfileInsight[]>([
    {
      category: 'Risk Score',
      value: 72,
      confidence: 94,
      source: 'Credit history, transaction patterns, payment behavior',
      isCorrect: null,
    },
    {
      category: 'Monthly Income',
      value: '₹72,000',
      confidence: 98,
      source: 'Salary deposits, employer verification',
      isCorrect: null,
    },
    {
      category: 'Primary Spending',
      value: 'Groceries & Food',
      confidence: 89,
      source: 'Transaction categorization (last 6 months)',
      isCorrect: null,
    },
    {
      category: 'Payment Reliability',
      value: 'High',
      confidence: 96,
      source: '100% on-time payments (24 months)',
      isCorrect: null,
    },
    {
      category: 'Savings Behavior',
      value: 'Moderate',
      confidence: 85,
      source: 'Average savings rate: 18% of income',
      isCorrect: null,
    },
    {
      category: 'Credit Utilization',
      value: '42%',
      confidence: 99,
      source: 'Credit card balances vs limits',
      isCorrect: null,
    },
    {
      category: 'Financial Stability',
      value: 'Stable',
      confidence: 91,
      source: 'Consistent income, low debt-to-income ratio',
      isCorrect: null,
    },
    {
      category: 'Loan Eligibility',
      value: 'Good',
      confidence: 87,
      source: 'Risk score, income, existing debts',
      isCorrect: null,
    },
  ])

  const spendingBreakdown = [
    { category: 'Groceries & Food', amount: 18500, percentage: 35, color: 'bg-primary' },
    { category: 'Utilities & Bills', amount: 12000, percentage: 23, color: 'bg-info' },
    { category: 'Transportation', amount: 8000, percentage: 15, color: 'bg-warning' },
    { category: 'Entertainment', amount: 6500, percentage: 12, color: 'bg-success' },
    { category: 'Shopping', amount: 5200, percentage: 10, color: 'bg-error' },
    { category: 'Others', amount: 2800, percentage: 5, color: 'bg-neutral-400' },
  ]

  const dataSources = [
    {
      name: 'Transaction History',
      timeframe: 'Last 12 months',
      records: 1247,
      icon: Database,
    },
    {
      name: 'Credit Bureau Data',
      timeframe: 'Last 24 months',
      records: 86,
      icon: Shield,
    },
    {
      name: 'Salary Deposits',
      timeframe: 'Last 24 months',
      records: 24,
      icon: TrendingUp,
    },
    {
      name: 'Third-party Verification',
      timeframe: 'Last 6 months',
      records: 12,
      icon: CheckCircle,
    },
  ]

  const handleFeedback = (insight: ProfileInsight) => {
    setSelectedInsight(insight)
    setShowFeedbackModal(true)
    setFeedbackText('')
    setFeedbackSubmitted(false)
  }

  const submitFeedback = () => {
    if (!selectedInsight || !feedbackText.trim()) return

    // Update the insight
    setInsights(prev =>
      prev.map(i =>
        i.category === selectedInsight.category
          ? { ...i, isCorrect: false }
          : i
      )
    )

    setFeedbackSubmitted(true)
    setTimeout(() => {
      setShowFeedbackModal(false)
      setFeedbackText('')
      setFeedbackSubmitted(false)
    }, 2000)
  }

  const markCorrect = (insight: ProfileInsight) => {
    setInsights(prev =>
      prev.map(i =>
        i.category === insight.category
          ? { ...i, isCorrect: true }
          : i
      )
    )
  }

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-success'
    if (score >= 60) return 'text-warning'
    return 'text-error'
  }

  const getRiskLabel = (score: number) => {
    if (score >= 80) return 'Low Risk'
    if (score >= 60) return 'Medium Risk'
    return 'High Risk'
  }

  return (
    <div className="min-h-screen bg-neutral-50 pt-28">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-dark to-primary text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-4 mb-3">
            <User size={48} className="text-white" />
            <h1 className="text-5xl font-bold">Explain My Profile</h1>
          </div>
          <p className="text-xl text-white/90">See exactly what the bank AI knows about you</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Risk Score Card */}
        <div className="bg-white rounded-xl p-8 border border-neutral-200 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Your Risk Score</h2>
              <p className="text-neutral-600">AI's overall assessment of your financial profile</p>
            </div>
            <div className="text-right">
              <div className={cn('text-6xl font-bold', getRiskColor(riskScore))}>{riskScore}</div>
              <p className={cn('text-lg font-semibold', getRiskColor(riskScore))}>{getRiskLabel(riskScore)}</p>
            </div>
          </div>

          <div className="relative w-full h-4 bg-neutral-200 rounded-full overflow-hidden">
            <div
              className={cn(
                'absolute top-0 left-0 h-full transition-all duration-500',
                riskScore >= 80 ? 'bg-success' : riskScore >= 60 ? 'bg-warning' : 'bg-error'
              )}
              style={{ width: `${riskScore}%` }}
            />
          </div>

          <div className="mt-4 p-4 bg-neutral-50 rounded-lg">
            <p className="text-sm text-neutral-700">
              <strong>What this means:</strong> The AI calculates your risk score based on payment history, 
              credit utilization, income stability, and debt levels. A score of {riskScore} means you're 
              considered {getRiskLabel(riskScore).toLowerCase()}.
            </p>
          </div>
        </div>

        {/* Spending Breakdown */}
        <div className="bg-white rounded-xl p-8 border border-neutral-200 mb-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Spending Categories</h2>
          <p className="text-neutral-600 mb-6">How the AI categorizes your monthly spending (avg. ₹53,000/month)</p>

          <div className="space-y-4">
            {spendingBreakdown.map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-neutral-900">{item.category}</span>
                  <span className="text-neutral-700">₹{item.amount.toLocaleString()} ({item.percentage}%)</span>
                </div>
                <div className="w-full h-3 bg-neutral-200 rounded-full overflow-hidden">
                  <div
                    className={cn(item.color, 'h-full transition-all duration-500')}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-white rounded-xl p-8 border border-neutral-200 mb-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">What the AI Knows About You</h2>
          <p className="text-neutral-600 mb-6">These insights are used for loan decisions, credit limits, and risk assessment</p>

          <div className="space-y-3">
            {insights.map((insight, idx) => (
              <div
                key={idx}
                className={cn(
                  'border-2 rounded-lg p-5 transition-all',
                  insight.isCorrect === false
                    ? 'border-error bg-error/5'
                    : insight.isCorrect === true
                    ? 'border-success bg-success/5'
                    : 'border-neutral-200 hover:border-primary'
                )}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-neutral-900">{insight.category}</h3>
                      {insight.isCorrect === false && (
                        <span className="px-2 py-0.5 bg-error text-white text-xs rounded-full font-semibold">
                          Disputed
                        </span>
                      )}
                      {insight.isCorrect === true && (
                        <CheckCircle size={16} className="text-success" />
                      )}
                    </div>
                    <p className="text-2xl font-bold text-primary mb-2">{insight.value}</p>
                    <p className="text-sm text-neutral-600">
                      <strong>Source:</strong> {insight.source}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-2">
                      <Info size={14} className="text-neutral-400" />
                      <span className="text-sm text-neutral-600">{insight.confidence}% confident</span>
                    </div>
                    <div className="flex gap-2">
                      {insight.isCorrect === null && (
                        <>
                          <button
                            onClick={() => markCorrect(insight)}
                            className="px-3 py-1 bg-success text-white text-sm rounded-lg hover:bg-success/90"
                          >
                            Correct
                          </button>
                          <button
                            onClick={() => handleFeedback(insight)}
                            className="px-3 py-1 bg-error text-white text-sm rounded-lg hover:bg-error/90 flex items-center gap-1"
                          >
                            <Edit3 size={14} />
                            Wrong
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${insight.confidence}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data Sources */}
        <div className="bg-white rounded-xl p-8 border border-neutral-200">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Data Sources Used</h2>
          <p className="text-neutral-600 mb-6">Where the AI gets your information from</p>

          <div className="grid md:grid-cols-2 gap-4">
            {dataSources.map((source, idx) => (
              <div key={idx} className="border-2 border-neutral-200 rounded-lg p-5 hover:border-primary transition-all">
                <div className="flex items-start gap-3">
                  <source.icon size={28} className="text-primary flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-bold text-neutral-900 mb-1">{source.name}</h3>
                    <p className="text-sm text-neutral-600 mb-2">{source.timeframe}</p>
                    <p className="text-sm font-semibold text-primary">{source.records} records analyzed</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-info/5 rounded-lg border border-info/20">
            <p className="text-sm text-neutral-700">
              <strong>Your Control:</strong> You can manage what data the AI can access in the{' '}
              <a href="/dpci" className="text-primary font-semibold hover:underline">Privacy Control (DPCI)</a> section.
              All data usage is logged in your Personal AI Agent (PAI).
            </p>
          </div>
        </div>

        {/* How to Improve */}
        <div className="mt-8 bg-gradient-to-r from-primary-dark to-primary text-white rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4">How to Improve Your Profile</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <TrendingUp size={32} className="mb-3 text-white" />
              <h3 className="font-bold mb-1">Increase Risk Score</h3>
              <p className="text-sm text-white/80">Pay bills on time, reduce credit utilization below 30%</p>
            </div>
            <div>
              <CheckCircle size={32} className="mb-3 text-white" />
              <h3 className="font-bold mb-1">Verify Information</h3>
              <p className="text-sm text-white/80">Mark insights as correct or dispute incorrect data</p>
            </div>
            <div>
              <Shield size={32} className="mb-3 text-white" />
              <h3 className="font-bold mb-1">Control Your Data</h3>
              <p className="text-sm text-white/80">Manage what data the AI can access in Privacy Control</p>
            </div>
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      {showFeedbackModal && selectedInsight && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full">
            <div className="p-6 border-b border-neutral-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Edit3 size={28} className="text-error" />
                <h2 className="text-2xl font-bold">Report Incorrect Information</h2>
              </div>
              <button
                onClick={() => setShowFeedbackModal(false)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              {feedbackSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle size={64} className="text-success mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">Feedback Submitted</h3>
                  <p className="text-neutral-600">Our team will review this information and update your profile.</p>
                </div>
              ) : (
                <>
                  <div className="mb-4 p-4 bg-neutral-50 rounded-lg border border-neutral-200">
                    <p className="text-sm text-neutral-600 mb-1">Disputed Insight:</p>
                    <p className="font-bold text-neutral-900">{selectedInsight.category}</p>
                    <p className="text-lg font-bold text-primary mt-1">{selectedInsight.value}</p>
                  </div>

                  <label className="block mb-2 text-sm font-semibold text-neutral-900">
                    What's incorrect? Please explain:
                  </label>
                  <textarea
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="e.g., My actual monthly income is ₹85,000, not ₹72,000"
                    className="w-full h-32 px-4 py-3 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-primary resize-none text-neutral-900"
                  />

                  <div className="mt-4 p-3 bg-info/5 rounded-lg border border-info/20">
                    <p className="text-xs text-neutral-700">
                      Your feedback will be reviewed by our team within 2-3 business days. 
                      You'll be notified once the correction is made.
                    </p>
                  </div>

                  <button
                    onClick={submitFeedback}
                    disabled={!feedbackText.trim()}
                    className="w-full mt-4 px-4 py-3 bg-error text-white rounded-lg font-semibold hover:bg-error/90 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit Feedback
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
