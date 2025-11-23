'use client'

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Users, Shield, CheckCircle, AlertCircle, Download, Search } from 'lucide-react'
import { useState } from 'react'
import Footer from '@/components/footer'

const kpiData = [
  { metric: 'Trust Score', value: '92%', trend: '+3%' },
  { metric: 'Active Users', value: '2,450', trend: '+12%' },
  { metric: 'Disputes', value: '23', trend: '-8%' },
  { metric: 'Avg Explanation Time', value: '1.2s', trend: '-0.3s' },
]

const fairnessData = [
  { group: 'Group A', falsePositive: 2.3, falseNegative: 3.1 },
  { group: 'Group B', falsePositive: 2.1, falseNegative: 3.2 },
  { group: 'Group C', falsePositive: 2.2, falseNegative: 3.0 },
]

const modelVersions = [
  { version: 'PAI v2.1', status: 'Active', accuracy: '94.2%', deployed: 'Jan 2025' },
  { version: 'PAI v2.0', status: 'Previous', accuracy: '93.8%', deployed: 'Dec 2024' },
  { version: 'PAI v1.9', status: 'Archived', accuracy: '92.1%', deployed: 'Nov 2024' },
]

const ledgerSample = [
  { id: 'LEG-001', action: 'Loan Decision', timestamp: 'Jan 15, 10:30 AM', actor: 'PAI v2.1', status: 'verified' },
  { id: 'LEG-002', action: 'Consent Changed', timestamp: 'Jan 15, 09:15 AM', actor: 'Customer', status: 'verified' },
  { id: 'LEG-003', action: 'Profile Updated', timestamp: 'Jan 14, 05:30 PM', actor: 'System', status: 'verified' },
]

const driftAlerts = [
  { metric: 'Model Accuracy', value: 94.2, threshold: 93.0, status: 'healthy' },
  { metric: 'Fairness Score', value: 91.8, threshold: 90.0, status: 'healthy' },
  { metric: 'Decision Latency', value: 1.2, threshold: 2.0, status: 'healthy' },
]

export default function GovernancePage() {
  const [searchLedger, setSearchLedger] = useState('')

  return (
    <div className="min-h-screen bg-neutral-50 pt-28">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Governance & Compliance</h1>
          <p className="text-neutral-600">Monitor model performance, fairness, and regulatory compliance</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {kpiData.map((kpi, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-neutral-200">
              <p className="text-sm font-medium text-neutral-600 mb-2">{kpi.metric}</p>
              <p className="text-3xl font-bold text-neutral-900">{kpi.value}</p>
              <p className="text-sm text-success mt-2 font-medium">{kpi.trend}</p>
            </div>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Decision Ledger Trends */}
          <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm">
            <h2 className="text-xl font-semibold mb-6">Decision Volume (Last 30 Days)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={[
                  { day: 'Day 1', decisions: 145 },
                  { day: 'Day 5', decisions: 162 },
                  { day: 'Day 10', decisions: 198 },
                  { day: 'Day 15', decisions: 175 },
                  { day: 'Day 20', decisions: 210 },
                  { day: 'Day 25', decisions: 195 },
                  { day: 'Day 30', decisions: 220 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }} />
                <Line type="monotone" dataKey="decisions" stroke="#0f766e" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Fairness Metrics */}
          <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm">
            <h2 className="text-xl font-semibold mb-6">Fairness Across Cohorts</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fairnessData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="group" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }} />
                <Bar dataKey="falsePositive" fill="#0f766e" name="False Positive" radius={[8, 8, 0, 0]} />
                <Bar dataKey="falseNegative" fill="#14b8a6" name="False Negative" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Drift Detection */}
        <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm mb-8">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <AlertCircle size={24} className="text-info" />
            Model Drift Detection
          </h2>
          <div className="space-y-3">
            {driftAlerts.map((alert, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg border border-neutral-200">
                <div>
                  <p className="font-medium text-neutral-900">{alert.metric}</p>
                  <p className="text-xs text-neutral-600">Threshold: {alert.threshold}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-bold text-lg text-neutral-900">{alert.value}</p>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    alert.status === 'healthy' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                  }`}>
                    {alert.status === 'healthy' ? 'Healthy' : 'Monitor'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Model Registry */}
        <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm mb-8">
          <h2 className="text-2xl font-semibold mb-6">Model Registry</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="text-left py-4 px-4 font-semibold text-neutral-900">Version</th>
                  <th className="text-left py-4 px-4 font-semibold text-neutral-900">Status</th>
                  <th className="text-left py-4 px-4 font-semibold text-neutral-900">Accuracy</th>
                  <th className="text-left py-4 px-4 font-semibold text-neutral-900">Deployed</th>
                  <th className="text-left py-4 px-4 font-semibold text-neutral-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {modelVersions.map((model) => (
                  <tr key={model.version} className="border-b border-neutral-100 hover:bg-neutral-50">
                    <td className="py-4 px-4 font-medium text-neutral-900">{model.version}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        model.status === 'Active' ? 'bg-success/10 text-success' : 'bg-neutral-100 text-neutral-600'
                      }`}>
                        {model.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-neutral-700">{model.accuracy}</td>
                    <td className="py-4 px-4 text-neutral-600 text-sm">{model.deployed}</td>
                    <td className="py-4 px-4">
                      {model.status === 'Active' ? (
                        <button className="text-primary hover:text-primary-dark text-sm font-medium">Details</button>
                      ) : (
                        <button className="text-neutral-500 text-sm font-medium">View</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ledger Explorer */}
        <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm mb-8">
          <h2 className="text-2xl font-semibold mb-6">Ledger Explorer (DCA)</h2>
          <div className="mb-6">
            <div className="relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search by ID, action, or timestamp..."
                value={searchLedger}
                onChange={(e) => setSearchLedger(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="space-y-3">
            {ledgerSample.map((entry) => (
              <div key={entry.id} className="border border-neutral-200 rounded-lg p-4 hover:bg-neutral-50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-neutral-900">{entry.action}</p>
                    <p className="text-sm text-neutral-600 mt-1">ID: {entry.id}</p>
                  </div>
                  <span className="px-3 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
                    Verified
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-neutral-600">Actor</p>
                    <p className="font-medium text-neutral-900">{entry.actor}</p>
                  </div>
                  <div>
                    <p className="text-neutral-600">Timestamp</p>
                    <p className="font-medium text-neutral-900">{entry.timestamp}</p>
                  </div>
                  <div>
                    <p className="text-neutral-600">Status</p>
                    <p className="font-medium text-neutral-900">Immutable</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Status */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Shield size={24} className="text-primary" />
              Compliance Status
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                <span className="font-medium text-neutral-900">GDPR Compliant</span>
                <CheckCircle size={20} className="text-success" />
              </div>
              <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                <span className="font-medium text-neutral-900">RBI Ready</span>
                <CheckCircle size={20} className="text-success" />
              </div>
              <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                <span className="font-medium text-neutral-900">Immutable Ledger</span>
                <CheckCircle size={20} className="text-success" />
              </div>
              <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                <span className="font-medium text-neutral-900">Audit Logs (DCA)</span>
                <CheckCircle size={20} className="text-success" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <AlertCircle size={24} className="text-info" />
              Recent Audits
            </h2>
            <div className="space-y-4">
              <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
                <p className="font-medium text-neutral-900 mb-1">January Fairness Audit</p>
                <p className="text-sm text-neutral-600">Passed • All cohorts within tolerance</p>
              </div>
              <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
                <p className="font-medium text-neutral-900 mb-1">Regulatory Compliance Check</p>
                <p className="text-sm text-neutral-600">Passed • RBI requirements met</p>
              </div>
              <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
                <p className="font-medium text-neutral-900 mb-1">Ledger Verification</p>
                <p className="text-sm text-neutral-600">Active • 100% records immutable</p>
              </div>
            </div>
          </div>
        </div>

        {/* Audit Pack Export */}
        <div className="mt-8 bg-gradient-to-r from-primary-dark to-primary text-white rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-3">Generate Audit Pack</h3>
          <p className="mb-6 text-white/90">Export signed compliance reports, ledger proofs, and fairness audits for regulators.</p>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-6 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-neutral-100 transition-colors">
              <Download size={20} /> Export PDF
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-primary-light text-primary font-semibold rounded-lg hover:bg-primary-dark transition-colors">
              <Download size={20} /> Export JSON + Proofs
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
