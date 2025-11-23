'use client'

import { Slider } from '@/components/ui/slider'
import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Download, ThumbsUp, ThumbsDown, MessageSquare, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { DecisionLedger } from '@/components/decision-ledger'
import { ExplainableAIQueries } from '@/components/explainable-ai-queries'
import { BiasDetectionCard } from '@/components/bias-detection-card'

const contributionData = [
  { name: 'Debt-to-Income', value: 35 },
  { name: 'Recent EMI', value: 25 },
  { name: 'Age', value: 18 },
  { name: 'Employment', value: 12 },
  { name: 'Credit Score', value: 10 },
]

const counterfactualData = [
  { income: 25000, probability: 25 },
  { income: 30000, probability: 35 },
  { income: 35000, probability: 55 },
  { income: 40000, probability: 75 },
  { income: 45000, probability: 88 },
]

const ledgerEntries = [
  {
    id: '1',
    timestamp: 'Jan 15, 2025 at 10:30 AM',
    action: 'Loan Decision Made',
    actor: 'PAI v2.1',
    details: 'Reviewed application and approved loan for ₹500,000',
    ledgerId: '0x7f8c8d9e0f1a2b3c4d5e6f7g8h9i0j1k',
    status: 'verified' as const,
  },
  {
    id: '2',
    timestamp: 'Jan 15, 2025 at 10:29 AM',
    actor: 'Customer Consent System',
    action: 'Consent Verified',
    details: 'Transaction history and income data use confirmed',
    ledgerId: '0x6e7d8c9b0a1f2g3h4i5j6k7l8m9n0o1p',
    status: 'verified' as const,
  },
]

const explainableQueries = [
  {
    feature: 'Debt-to-Income Ratio',
    importance: 35,
    question: 'Why does my debt-to-income ratio matter?',
    answer: 'Your debt-to-income ratio (46%) shows how much of your monthly income goes toward debt payments. Banks use this to ensure you can afford new loan payments. A ratio below 43% is typically considered healthy.',
  },
  {
    feature: 'Recent EMI',
    importance: 25,
    question: 'Why was my recent missed EMI payment considered?',
    answer: 'While you had one missed EMI in 24 months, your overall history is clean. We weighted this less because it was recent and isolated, suggesting a temporary issue rather than a pattern.',
  },
  {
    feature: 'Employment',
    importance: 12,
    question: 'How does my employment status affect approval?',
    answer: 'Stable employment indicates reliable income. Your 5-year tenure at the same employer signals job security, which reduces lending risk.',
  },
]

const biasMetrics = [
  { cohort: 'Age 25-35', fpRate: 2.1, fnRate: 3.2, disparity: 1.1 },
  { cohort: 'Age 35-50', fpRate: 2.0, fnRate: 3.1, disparity: 0.9 },
  { cohort: 'Urban', fpRate: 2.2, fnRate: 3.0, disparity: 1.0 },
  { cohort: 'Rural', fpRate: 1.9, fnRate: 3.3, disparity: 1.2 },
]

export default function ExplainDecision() {
  const [incomeSlider, setIncomeSlider] = useState(35000)
  const [debtSlider, setDebtSlider] = useState(46)

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-neutral-900 mb-2">Loan Decision Explained</h1>
              <p className="text-neutral-600">Decision ID: DEC-2025-001456 • January 15, 2025</p>
            </div>
            <div className="px-4 py-2 bg-success/10 text-success font-semibold rounded-lg">
              ✓ Approved
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Decision Summary */}
        <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm mb-8">
          <h2 className="text-2xl font-semibold mb-4">Why This Decision Was Made</h2>
          <p className="text-lg text-neutral-700 leading-relaxed mb-6">
            Your loan application was <span className="font-semibold text-success">approved</span> for ₹500,000 at 8.5% interest because your debt-to-income ratio of 46% and consistent employment history demonstrate strong repayment capacity, despite one recent missed EMI payment.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-neutral-50 rounded-lg p-4">
              <p className="text-sm font-medium text-neutral-600 mb-2">Confidence Score</p>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-primary">87%</p>
                <p className="text-sm text-neutral-600">High confidence</p>
              </div>
            </div>
            <div className="bg-neutral-50 rounded-lg p-4">
              <p className="text-sm font-medium text-neutral-600 mb-2">Model Version</p>
              <p className="text-lg font-semibold text-neutral-900">PAI v2.1</p>
              <p className="text-xs text-neutral-600 mt-1">Last updated: Jan 2025</p>
            </div>
            <div className="bg-neutral-50 rounded-lg p-4">
              <p className="text-sm font-medium text-neutral-600 mb-2">Processing Time</p>
              <p className="text-lg font-semibold text-neutral-900">1.2 seconds</p>
              <p className="text-xs text-neutral-600 mt-1">Via Explainable QIX</p>
            </div>
          </div>
        </div>

        {/* Top Contributors Chart */}
        <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm mb-8">
          <h2 className="text-2xl font-semibold mb-6">Key Factors Contributing to Decision</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={contributionData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#9ca3af" />
              <YAxis dataKey="name" type="category" width={150} stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }} />
              <Bar dataKey="value" fill="#0f766e" radius={8} />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-sm text-neutral-600 mt-4">These factors had the strongest influence on the approval decision. Hover for details.</p>
        </div>

        {/* Counterfactual Analysis */}
        <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm mb-8">
          <h2 className="text-2xl font-semibold mb-6">What Would Change The Decision?</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Income Slider */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-4">
                If your monthly income was ₹{incomeSlider.toLocaleString()}
              </label>
              <Slider
                value={[incomeSlider]}
                onValueChange={(value) => setIncomeSlider(value[0])}
                min={25000}
                max={50000}
                step={1000}
                className="mb-6"
              />
              <p className="text-sm text-neutral-600">
                At ₹{incomeSlider.toLocaleString()} income, your approval probability would be{' '}
                <span className="font-semibold text-neutral-900">
                  {Math.round(((incomeSlider - 25000) / (50000 - 25000)) * 100)}%
                </span>
              </p>
            </div>

            {/* Debt Slider */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-4">
                If your debt-to-income ratio was {debtSlider}%
              </label>
              <Slider
                value={[debtSlider]}
                onValueChange={(value) => setDebtSlider(value[0])}
                min={20}
                max={80}
                step={1}
                className="mb-6"
              />
              <p className="text-sm text-neutral-600">
                At {debtSlider}% debt ratio, your approval probability would be{' '}
                <span className="font-semibold text-neutral-900">
                  {Math.round(100 - (debtSlider - 20) * 1.5)}%
                </span>
              </p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-info/10 rounded-lg border border-info/20">
            <p className="text-sm text-neutral-700">
              💡 <span className="font-medium">Insight:</span> Increasing your income to ₹45,000/month would boost your approval probability to 88%. Reducing debt-to-income ratio below 40% would increase certainty.
            </p>
          </div>
        </div>

        {/* Data Used */}
        <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm mb-8">
          <h2 className="text-2xl font-semibold mb-6">Data & Inputs Used</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
              <p className="text-xs font-medium text-neutral-600 mb-1">INCOME DATA</p>
              <p className="font-semibold text-neutral-900">₹35,000/month</p>
              <p className="text-xs text-neutral-600 mt-1">From bank statements (6 months)</p>
            </div>
            <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
              <p className="text-xs font-medium text-neutral-600 mb-1">CREDIT SCORE</p>
              <p className="font-semibold text-neutral-900">720/900</p>
              <p className="text-xs text-neutral-600 mt-1">From credit bureau (verified)</p>
            </div>
            <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
              <p className="text-xs font-medium text-neutral-600 mb-1">EMI HISTORY</p>
              <p className="font-semibold text-neutral-900">1 missed in 24 months</p>
              <p className="text-xs text-neutral-600 mt-1">Recent, but otherwise clean</p>
            </div>
          </div>
        </div>

        {/* Bias Check */}
        <ExplainableAIQueries queries={explainableQueries} />
        <BiasDetectionCard
          metrics={biasMetrics}
          overallStatus="pass"
          explanation="This decision passed all fairness tests. Analysis across age groups and geographic regions shows no disparate impact. The model's false positive and false negative rates are consistent across cohorts, indicating equitable decision-making."
        />
        <DecisionLedger entries={ledgerEntries} />
        <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm mb-8">
          <div className="flex items-start gap-4 mb-6">
            <AlertCircle className="text-success flex-shrink-0 mt-1" size={24} />
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">Fairness & Bias Check</h3>
              <p className="text-neutral-600 mb-4">
                This decision passed all fairness tests. No disparate impact detected across protected attributes.
              </p>
              <button className="text-primary hover:text-primary-dark text-sm font-medium">
                View detailed bias report →
              </button>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm mb-8">
          <h2 className="text-xl font-semibold mb-6">What Can You Do?</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <button className="p-4 border border-neutral-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-left">
              <ThumbsUp size={20} className="text-primary mb-2" />
              <p className="font-medium">Found Helpful</p>
              <p className="text-sm text-neutral-600 mt-1">Let us know this was useful</p>
            </button>
            <button className="p-4 border border-neutral-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-left">
              <ThumbsDown size={20} className="text-warning mb-2" />
              <p className="font-medium">Dispute Decision</p>
              <p className="text-sm text-neutral-600 mt-1">Challenge this decision</p>
            </button>
            <button className="p-4 border border-neutral-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-left">
              <Download size={20} className="text-primary mb-2" />
              <p className="font-medium">Download Report</p>
              <p className="text-sm text-neutral-600 mt-1">Get PDF compliance pack</p>
            </button>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="bg-gradient-to-r from-primary-dark to-primary text-white rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Need More Help?</h3>
          <p className="mb-6 text-white/90">Request a human review or speak with our support team</p>
          <Link href="/support" className="inline-block px-6 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-neutral-100 transition-colors">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}
