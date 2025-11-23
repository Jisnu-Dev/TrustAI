'use client'

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { AlertCircle, TrendingUp, Lock, Activity, ArrowRight, Eye } from 'lucide-react'
import Link from 'next/link'

const riskData = [
  { name: 'Debt Ratio', value: 35 },
  { name: 'Recent EMI', value: 25 },
  { name: 'Travel Spend', value: 18 },
  { name: 'Age', value: 12 },
  { name: 'Income', value: 10 },
]

const spendingData = [
  { month: 'Jan', amount: 2400 },
  { month: 'Feb', amount: 2210 },
  { month: 'Mar', amount: 2290 },
  { month: 'Apr', amount: 2000 },
  { month: 'May', amount: 2181 },
  { month: 'Jun', amount: 2500 },
]

const activityTimeline = [
  { id: 1, type: 'Loan Decision', status: 'Approved', time: '2 hours ago', icon: '✓' },
  { id: 2, type: 'Profile Updated', status: 'Completed', time: '1 day ago', icon: '↻' },
  { id: 3, type: 'Consent Changed', status: 'Updated', time: '3 days ago', icon: '🔒' },
]

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Welcome Back</h1>
          <p className="text-neutral-600">Your AI-driven financial overview</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Risk Score Card */}
          <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-neutral-600 mb-1">Risk Score</p>
                <p className="text-3xl font-bold text-neutral-900">46</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <AlertCircle size={24} className="text-warning" />
              </div>
            </div>
            <p className="text-sm text-neutral-600">Overdue EMIs & recent travel spend</p>
          </div>

          {/* Active Consents */}
          <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-neutral-600 mb-1">Active Consents</p>
                <p className="text-3xl font-bold text-neutral-900">7/10</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Lock size={24} className="text-primary" />
              </div>
            </div>
            <Link href="/consent" className="text-sm text-primary hover:text-primary-dark font-medium flex items-center gap-1">
              Manage <ArrowRight size={16} />
            </Link>
          </div>

          {/* Last AI Action */}
          <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-neutral-600 mb-1">Last AI Action</p>
                <p className="font-bold text-neutral-900">Loan Approved</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <Activity size={24} className="text-success" />
              </div>
            </div>
            <Link href="/explain-decision" className="text-sm text-primary hover:text-primary-dark font-medium flex items-center gap-1">
              View Explanation <Eye size={16} />
            </Link>
          </div>
        </div>

        {/* Main Charts Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Feature Contribution Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm">
            <h2 className="text-xl font-semibold mb-6">Top Risk Contributors</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={riskData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }} />
                <Bar dataKey="value" fill="#0f766e" radius={8} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Consent Status */}
          <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm">
            <h2 className="text-xl font-semibold mb-6">Consent Status</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'Active', value: 7 },
                    { name: 'Inactive', value: 3 },
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="#0f766e" />
                  <Cell fill="#e5e7eb" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <p className="text-sm text-neutral-600 text-center mt-4">7 Active, 3 Inactive</p>
          </div>
        </div>

        {/* Spending Trends */}
        <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm mb-8">
          <h2 className="text-xl font-semibold mb-6">Spending Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={spendingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }} />
              <Line type="monotone" dataKey="amount" stroke="#14b8a6" strokeWidth={3} dot={{ fill: '#0f766e', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-sm text-neutral-600 mt-4">Your spending has been consistent. Recent travel increased expenses by 15%.</p>
        </div>

        {/* Activity Timeline */}
        <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm">
          <h2 className="text-xl font-semibold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {activityTimeline.map((item) => (
              <div key={item.id} className="flex items-center gap-4 pb-4 border-b border-neutral-200 last:border-0">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-neutral-900">{item.type}</p>
                  <p className="text-sm text-neutral-600">{item.time}</p>
                </div>
                <span className="px-3 py-1 bg-neutral-100 text-neutral-700 text-xs font-medium rounded-full">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
