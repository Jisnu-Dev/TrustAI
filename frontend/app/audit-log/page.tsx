'use client'

import { useState } from 'react'
import { Shield, Search, Download, Lock, CheckCircle, AlertCircle, History, Database, X, Filter, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import Footer from '@/components/footer'

interface AuditEntry {
  id: string
  timestamp: string
  type: 'consent' | 'decision' | 'model' | 'access'
  action: string
  details: string
  actor: string
  ledgerId: string
  modelVersion?: string
  inputs?: string[]
  verified: boolean
}

export default function AuditLogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [selectedEntry, setSelectedEntry] = useState<AuditEntry | null>(null)
  const [showModal, setShowModal] = useState(false)

  const auditEntries: AuditEntry[] = [
    {
      id: '1',
      timestamp: '2025-01-15 14:23:45',
      type: 'decision',
      action: 'Loan Application Denied',
      details: 'Loan application #LA-2025-001 denied due to high debt-to-income ratio (62%)',
      actor: 'AI Decision Engine v3.2',
      ledgerId: 'DCA-748291A3B5C6D7E8F9',
      modelVersion: 'credit-risk-v3.2.1',
      inputs: ['Income: ₹72,000', 'Debt: ₹45,000', 'Credit Score: 680', 'EMI Defaults: 2'],
      verified: true,
    },
    {
      id: '2',
      timestamp: '2025-01-15 14:20:12',
      type: 'consent',
      action: 'Consent Granted: Transaction History',
      details: 'User granted access to transaction history for loan processing',
      actor: 'User (via PAI)',
      ledgerId: 'DCA-A1B2C3D4E5F6G7H8I9',
      verified: true,
    },
    {
      id: '3',
      timestamp: '2025-01-14 09:15:33',
      type: 'access',
      action: 'Data Access: Credit Bureau',
      details: 'Credit bureau data accessed for risk assessment',
      actor: 'Risk Assessment Module',
      ledgerId: 'DCA-9Z8Y7X6W5V4U3T2S1',
      modelVersion: 'risk-scoring-v2.1.0',
      inputs: ['Credit History', 'Payment Records', 'Loan Inquiries'],
      verified: true,
    },
    {
      id: '4',
      timestamp: '2025-01-12 16:42:18',
      type: 'decision',
      action: 'Account Temporarily Blocked',
      details: 'Unusual transaction patterns detected - account blocked for security',
      actor: 'AI Fraud Detection v4.1',
      ledgerId: 'DCA-F1E2D3C4B5A6Z7Y8X9',
      modelVersion: 'fraud-detection-v4.1.2',
      inputs: ['Location: Dubai', 'Amount: ₹2.3L', 'Time: 2-4 AM', 'Travel Alert: None'],
      verified: true,
    },
    {
      id: '5',
      timestamp: '2025-01-12 16:40:05',
      type: 'model',
      action: 'Model Updated: Fraud Detection',
      details: 'Fraud detection model upgraded to v4.1.2 with improved pattern recognition',
      actor: 'System Admin',
      ledgerId: 'DCA-P9O8N7M6L5K4J3I2',
      modelVersion: 'fraud-detection-v4.1.2',
      verified: true,
    },
    {
      id: '6',
      timestamp: '2025-01-10 11:28:56',
      type: 'consent',
      action: 'Consent Revoked: Location Data',
      details: 'User revoked access to location data for spending insights',
      actor: 'User (via DPCI)',
      ledgerId: 'DCA-H1G2F3E4D5C6B7A8',
      verified: true,
    },
    {
      id: '7',
      timestamp: '2025-01-10 10:15:42',
      type: 'decision',
      action: 'Transaction Flagged for Review',
      details: 'Transaction to TechGadgets Online (₹85,000) flagged due to merchant fraud rate',
      actor: 'AI Transaction Monitor v2.8',
      ledgerId: 'DCA-Q1W2E3R4T5Y6U7I8',
      modelVersion: 'transaction-monitor-v2.8.0',
      inputs: ['Merchant: TechGadgets', 'Amount: ₹85,000', 'Fraud Rate: 12%', 'First Purchase: Yes'],
      verified: true,
    },
    {
      id: '8',
      timestamp: '2025-01-08 15:33:21',
      type: 'decision',
      action: 'Credit Limit Reduced',
      details: 'Credit limit reduced from ₹2L to ₹1.5L due to increased utilization',
      actor: 'AI Credit Management v3.5',
      ledgerId: 'DCA-Z9X8C7V6B5N4M3L2',
      modelVersion: 'credit-management-v3.5.1',
      inputs: ['Utilization: 85%', 'Loan Inquiries: 3', 'Savings: -60%', 'Payments: 100%'],
      verified: true,
    },
    {
      id: '9',
      timestamp: '2025-01-05 08:45:17',
      type: 'access',
      action: 'Data Access: Spending Patterns',
      details: 'Spending pattern analysis for personalized offers',
      actor: 'Marketing AI Module',
      ledgerId: 'DCA-A9S8D7F6G5H4J3K2',
      modelVersion: 'spending-analysis-v1.2.0',
      inputs: ['Transaction History', 'Category Data', 'Merchant Data'],
      verified: true,
    },
    {
      id: '10',
      timestamp: '2025-01-03 13:20:08',
      type: 'consent',
      action: 'Consent Granted: Biometric Data',
      details: 'User granted access to biometric authentication data',
      actor: 'User (via PAI)',
      ledgerId: 'DCA-L1K2J3H4G5F6D7S8',
      verified: true,
    },
  ]

  // Activity over time data
  const activityData = [
    { date: 'Jan 3', decisions: 2, consents: 3, access: 1, models: 0 },
    { date: 'Jan 5', decisions: 3, consents: 1, access: 2, models: 0 },
    { date: 'Jan 8', decisions: 5, consents: 2, access: 3, models: 1 },
    { date: 'Jan 10', decisions: 4, consents: 4, access: 2, models: 0 },
    { date: 'Jan 12', decisions: 6, consents: 1, access: 4, models: 2 },
    { date: 'Jan 14', decisions: 3, consents: 2, access: 3, models: 0 },
    { date: 'Jan 15', decisions: 4, consents: 3, access: 1, models: 0 },
  ]

  // Activity by type
  const typeData = [
    { name: 'AI Decisions', value: 27, color: '#0f766e' },
    { name: 'Consent Changes', value: 16, color: '#14b8a6' },
    { name: 'Data Access', value: 16, color: '#3b82f6' },
    { name: 'Model Updates', value: 3, color: '#8b5cf6' },
  ]

  // Model versions used
  const modelData = [
    { name: 'Credit Risk v3.2', usage: 45 },
    { name: 'Fraud Detection v4.1', usage: 38 },
    { name: 'Transaction Monitor v2.8', usage: 32 },
    { name: 'Credit Mgmt v3.5', usage: 28 },
    { name: 'Risk Scoring v2.1', usage: 22 },
  ]

  const filteredEntries = auditEntries.filter(entry => {
    const matchesSearch = entry.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.ledgerId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterType === 'all' || entry.type === filterType
    return matchesSearch && matchesFilter
  })

  const handleViewDetails = (entry: AuditEntry) => {
    setSelectedEntry(entry)
    setShowModal(true)
  }

  const handleExport = () => {
    const dataStr = JSON.stringify(auditEntries, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `audit-log-${Date.now()}.json`
    link.click()
  }

  const copyLedgerId = (ledgerId: string) => {
    navigator.clipboard.writeText(ledgerId)
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'decision': return 'bg-primary text-white'
      case 'consent': return 'bg-info text-white'
      case 'access': return 'bg-warning text-white'
      case 'model': return 'bg-purple-600 text-white'
      default: return 'bg-neutral-500 text-white'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'decision': return <AlertCircle size={20} />
      case 'consent': return <Lock size={20} />
      case 'access': return <Database size={20} />
      case 'model': return <Shield size={20} />
      default: return <History size={20} />
    }
  }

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
              <h1 className="text-5xl font-bold bg-gradient-to-br from-neutral-900 via-primary to-primary-dark bg-clip-text text-transparent">Immutable Audit Log</h1>
              <p className="text-xl text-neutral-600 mt-2">Complete tamper-proof record of all AI decisions and data usage (DCA Layer)</p>
            </div>
          </div>
          
          {/* Verification Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 backdrop-blur-sm rounded-full border border-success/30 mt-4">
            <CheckCircle size={16} className="text-success" />
            <span className="text-sm font-semibold text-success">All Entries Cryptographically Verified</span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats with Glassmorphic Design */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <AlertCircle size={28} className="text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">27</p>
                <p className="text-neutral-600 text-sm">AI Decisions</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-info/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-info/10 rounded-xl">
                <Lock size={28} className="text-info" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">16</p>
                <p className="text-neutral-600 text-sm">Consent Changes</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-warning/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-warning/10 rounded-xl">
                <Database size={28} className="text-warning" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">16</p>
                <p className="text-neutral-600 text-sm">Data Access</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-success/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-success/10 rounded-xl">
                <CheckCircle size={28} className="text-success" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">100%</p>
                <p className="text-neutral-600 text-sm">Verified</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Activity Timeline */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200 shadow-md">
            <h2 className="text-xl font-bold text-neutral-900 mb-4">Activity Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }} />
                <Legend />
                <Line type="monotone" dataKey="decisions" stroke="#0f766e" strokeWidth={2} name="Decisions" />
                <Line type="monotone" dataKey="consents" stroke="#3b82f6" strokeWidth={2} name="Consents" />
                <Line type="monotone" dataKey="access" stroke="#f59e0b" strokeWidth={2} name="Access" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Activity by Type */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200 shadow-md">
            <h2 className="text-xl font-bold text-neutral-900 mb-4">Activity by Type</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={typeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Model Usage */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200 shadow-md md:col-span-2">
            <h2 className="text-xl font-bold text-neutral-900 mb-4">AI Model Usage</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={modelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }} />
                <Bar dataKey="usage" fill="#0f766e" radius={[8, 8, 0, 0]} name="Times Used" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200 shadow-md mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search size={20} className="absolute left-3 top-3 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by action, details, or ledger ID..."
                className="w-full pl-10 pr-4 py-3 border-2 border-neutral-200 rounded-xl focus:outline-none focus:border-primary text-neutral-900 bg-white shadow-sm"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-3 border-2 border-neutral-200 rounded-xl focus:outline-none focus:border-primary text-neutral-900 bg-white shadow-sm"
              >
                <option value="all">All Types</option>
                <option value="decision">Decisions</option>
                <option value="consent">Consents</option>
                <option value="access">Data Access</option>
                <option value="model">Model Updates</option>
              </select>
              <button
                onClick={handleExport}
                className="px-4 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark hover:scale-105 transition-all flex items-center gap-2 shadow-md whitespace-nowrap"
              >
                <Download size={20} />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Audit Entries */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-neutral-200 shadow-md">
          <h2 className="text-3xl font-bold text-neutral-900 mb-2">Audit Entries ({filteredEntries.length})</h2>
          <p className="text-neutral-600 mb-6">Click on any entry to view complete details</p>

          <div className="space-y-3">
            {filteredEntries.map((entry) => (
              <div
                key={entry.id}
                className="border-2 border-neutral-200 rounded-xl p-5 hover:border-primary hover:shadow-lg transition-all cursor-pointer bg-white"
                onClick={() => handleViewDetails(entry)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="p-2 bg-white rounded-xl shadow-sm">
                      <div className={cn('p-1.5 rounded-lg', getTypeColor(entry.type))}>
                        {getTypeIcon(entry.type)}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-neutral-900">{entry.action}</h3>
                        {entry.verified && (
                          <div className="p-1 bg-success/10 rounded-lg">
                            <CheckCircle size={16} className="text-success" />
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-neutral-600 mb-3 leading-relaxed">{entry.details}</p>
                      <div className="flex items-center gap-4 text-xs text-neutral-500">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {entry.timestamp}
                        </span>
                        <span>Actor: {entry.actor}</span>
                        {entry.modelVersion && <span>Model: {entry.modelVersion}</span>}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      copyLedgerId(entry.ledgerId)
                    }}
                    className="px-3 py-1.5 bg-gradient-to-r from-neutral-100 to-neutral-50 text-neutral-700 text-xs rounded-xl hover:from-primary/10 hover:to-primary/5 border border-neutral-200 font-mono transition-all"
                    title="Copy Ledger ID"
                  >
                    {entry.ledgerId.slice(0, 12)}...
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Features */}
        <div className="mt-12 bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white rounded-2xl p-10 shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">Audit Log Security</h2>
            <p className="text-white/80 mb-8">Enterprise-grade security and compliance</p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <Lock size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Tamper-Proof</h3>
                <p className="text-sm text-white/80">Each entry is cryptographically signed and immutable once written</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <Search size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Fully Queryable</h3>
                <p className="text-sm text-white/80">Search and filter by any field for compliance reporting</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <Shield size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Permissioned Access</h3>
                <p className="text-sm text-white/80">Role-based access control for users, auditors, and regulators</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {showModal && selectedEntry && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full my-8 shadow-2xl">
            <div className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-t-2xl flex items-center justify-between border-b border-primary/20">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-xl shadow-sm">
                  <div className={cn('p-1.5 rounded-lg', getTypeColor(selectedEntry.type))}>
                    {getTypeIcon(selectedEntry.type)}
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Audit Entry Details</h2>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 p-2 rounded-lg transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Action */}
              <div>
                <label className="text-sm font-semibold text-neutral-600">Action</label>
                <p className="text-lg font-bold text-neutral-900 mt-1">{selectedEntry.action}</p>
              </div>

              {/* Details */}
              <div>
                <label className="text-sm font-semibold text-neutral-600">Details</label>
                <p className="text-neutral-900 mt-1 p-4 bg-gradient-to-r from-neutral-50 to-neutral-100 rounded-xl shadow-sm">{selectedEntry.details}</p>
              </div>

              {/* Metadata */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-neutral-600">Timestamp</label>
                  <p className="text-neutral-900 mt-1">{selectedEntry.timestamp}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-neutral-600">Type</label>
                  <span className={cn('inline-block px-3 py-1.5 rounded-xl text-sm font-bold mt-1 shadow-sm', getTypeColor(selectedEntry.type))}>
                    {selectedEntry.type.toUpperCase()}
                  </span>
                </div>
                <div>
                  <label className="text-sm font-semibold text-neutral-600">Actor</label>
                  <p className="text-neutral-900 mt-1">{selectedEntry.actor}</p>
                </div>
                {selectedEntry.modelVersion && (
                  <div>
                    <label className="text-sm font-semibold text-neutral-600">Model Version</label>
                    <p className="text-neutral-900 mt-1 font-mono text-sm">{selectedEntry.modelVersion}</p>
                  </div>
                )}
              </div>

              {/* Inputs */}
              {selectedEntry.inputs && (
                <div>
                  <label className="text-sm font-semibold text-neutral-600">Inputs Used</label>
                  <div className="mt-2 space-y-2">
                    {selectedEntry.inputs.map((input, idx) => (
                      <div key={idx} className="p-3 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl border border-primary/20 text-sm shadow-sm">
                        {input}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Ledger ID */}
              <div>
                <label className="text-sm font-semibold text-neutral-600">Ledger ID (Immutable)</label>
                <div className="mt-2 flex items-center gap-2">
                  <code className="flex-1 p-3 bg-neutral-900 text-success rounded-xl font-mono text-sm shadow-sm">
                    {selectedEntry.ledgerId}
                  </code>
                  <button
                    onClick={() => copyLedgerId(selectedEntry.ledgerId)}
                    className="px-4 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark hover:scale-105 transition-all shadow-md"
                  >
                    Copy
                  </button>
                </div>
              </div>

              {/* Verification */}
              <div className="p-5 bg-gradient-to-r from-success/5 to-success/10 rounded-xl border-2 border-success flex items-center gap-3 shadow-sm">
                <div className="p-2 bg-success/10 rounded-lg">
                  <CheckCircle size={24} className="text-success" />
                </div>
                <div>
                  <p className="font-bold text-success text-lg">Verified & Immutable</p>
                  <p className="text-sm text-neutral-600">This entry is cryptographically signed and cannot be altered</p>
                </div>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="w-full px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark hover:scale-105 transition-all shadow-lg"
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
