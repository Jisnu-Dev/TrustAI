'use client'

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { Edit2, Check, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { ProfileCorrectionTicket } from '@/components/profile-correction-ticket'

const profileRadarData = [
  { category: 'Spending', value: 75 },
  { category: 'Savings', value: 55 },
  { category: 'Debt', value: 40 },
  { category: 'Employment', value: 85 },
  { category: 'Credit', value: 70 },
]

const simulationData = [
  { scenario: 'Current', score: 46 },
  { scenario: 'With Corrections', score: 35 },
  { scenario: 'If Promoted', score: 32 },
]

const correctionTickets = [
  {
    id: 'COR-001',
    attribute: 'Income',
    oldValue: '₹35,000/month',
    newValue: '₹38,000/month',
    reason: 'Recent promotion bonus included',
    status: 'verified' as const,
    submittedAt: 'Jan 10, 2025',
    impactScore: 12,
  },
]

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div className="min-h-screen pt-28">
      {/* Hero Header with Gradient Background */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-info/10 via-primary/5 to-primary-light/10">
        {/* Animated Background Circles */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-72 h-72 bg-info/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg">
              <Edit2 size={40} className="text-primary" />
            </div>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-br from-neutral-900 via-primary to-info bg-clip-text text-transparent">Your AI Profile</h1>
              <p className="text-xl text-neutral-600 mt-2">This is how financial institutions see you</p>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark hover:scale-105 transition-all shadow-lg whitespace-nowrap"
          >
            <Edit2 size={18} />
            {isEditing ? 'Done' : 'Edit Profile'}
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* AI Summary */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-info/20 shadow-md hover:shadow-xl transition-all mb-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Profile Summary</h2>
          <p className="text-lg text-neutral-700 leading-relaxed mb-6 p-4 bg-gradient-to-r from-neutral-50 to-neutral-100 rounded-xl shadow-sm">
            <span className="font-semibold text-neutral-900">Spending profile:</span> Cautious saver with consistent monthly income of ₹35,000. Prefers essential purchases with occasional travel spending. <span className="font-semibold text-neutral-900">Credit risk:</span> Medium. Maintain EMI payments and reduce debt-to-income ratio for better rates.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 p-3 bg-success/5 rounded-xl border border-success/20">
              <div className="p-1 bg-success/10 rounded-lg">
                <Check size={20} className="text-success flex-shrink-0" />
              </div>
              <span className="text-neutral-700 text-lg">Stable employment for 5+ years</span>
            </li>
            <li className="flex items-start gap-3 p-3 bg-warning/5 rounded-xl border border-warning/20">
              <div className="p-1 bg-warning/10 rounded-lg">
                <AlertCircle size={20} className="text-warning flex-shrink-0" />
              </div>
              <span className="text-neutral-700 text-lg">Recent travel expenses increased by 30%</span>
            </li>
            <li className="flex items-start gap-3 p-3 bg-warning/5 rounded-xl border border-warning/20">
              <div className="p-1 bg-warning/10 rounded-lg">
                <AlertCircle size={20} className="text-warning flex-shrink-0" />
              </div>
              <span className="text-neutral-700 text-lg">One EMI payment delayed in past 24 months</span>
            </li>
          </ul>
        </div>

        {/* Profile Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Radar Chart */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-primary/20 shadow-md hover:shadow-xl transition-all">
            <h3 className="text-xl font-bold text-neutral-900 mb-6">Profile Attributes</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={profileRadarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="category" stroke="#9ca3af" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#9ca3af" />
                <Radar name="Profile" dataKey="value" stroke="#0f766e" fill="#14b8a6" fillOpacity={0.5} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Key Attributes */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-primary/20 shadow-md hover:shadow-xl transition-all lg:col-span-2">
            <h3 className="text-xl font-bold text-neutral-900 mb-6">Financial Attributes</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-5 bg-gradient-to-br from-success/5 to-success/10 rounded-xl border border-success/20 shadow-sm hover:shadow-md transition-all">
                <p className="text-xs font-bold text-neutral-600 mb-2 tracking-wide">INCOME BRACKET</p>
                <p className="font-bold text-neutral-900 text-2xl">₹25K - ₹40K/month</p>
                <div className="flex items-center gap-2 mt-3">
                  <div className="p-1 bg-success/10 rounded-lg">
                    <Check size={14} className="text-success" />
                  </div>
                  <p className="text-xs text-neutral-600">Verified via salary slips</p>
                </div>
              </div>
              <div className="p-5 bg-gradient-to-br from-warning/5 to-warning/10 rounded-xl border border-warning/20 shadow-sm hover:shadow-md transition-all">
                <p className="text-xs font-bold text-neutral-600 mb-2 tracking-wide">DEBT-TO-INCOME</p>
                <p className="font-bold text-neutral-900 text-2xl">46%</p>
                <div className="flex items-center gap-2 mt-3">
                  <div className="p-1 bg-warning/10 rounded-lg">
                    <AlertCircle size={14} className="text-warning" />
                  </div>
                  <p className="text-xs text-neutral-600">Moderate - Room for improvement</p>
                </div>
              </div>
              <div className="p-5 bg-gradient-to-br from-info/5 to-info/10 rounded-xl border border-info/20 shadow-sm hover:shadow-md transition-all">
                <p className="text-xs font-bold text-neutral-600 mb-2 tracking-wide">CREDIT SCORE</p>
                <p className="font-bold text-neutral-900 text-2xl">720/900</p>
                <div className="flex items-center gap-2 mt-3">
                  <div className="p-1 bg-info/10 rounded-lg">
                    <Check size={14} className="text-info" />
                  </div>
                  <p className="text-xs text-neutral-600">Good standing</p>
                </div>
              </div>
              <div className="p-5 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-primary/20 shadow-sm hover:shadow-md transition-all">
                <p className="text-xs font-bold text-neutral-600 mb-2 tracking-wide">EMPLOYMENT</p>
                <p className="font-bold text-neutral-900 text-2xl">Stable (5+ years)</p>
                <div className="flex items-center gap-2 mt-3">
                  <div className="p-1 bg-primary/10 rounded-lg">
                    <Check size={14} className="text-primary" />
                  </div>
                  <p className="text-xs text-neutral-600">Same company</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Prediction & Correction */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-primary/20 shadow-md hover:shadow-xl transition-all mb-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">If You Make These Changes</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={simulationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="scenario" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }} />
              <Bar dataKey="score" fill="#0f766e" radius={8} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-success/5 to-success/10 rounded-xl border border-success/20 shadow-sm">
              <div className="p-1 bg-success/10 rounded-lg mt-1">
                <Check size={18} className="text-success" />
              </div>
              <p className="text-neutral-700">
                <span className="font-bold">Increase income to ₹40K/month</span> → Risk score drops to 35
              </p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-info/5 to-info/10 rounded-xl border border-info/20 shadow-sm">
              <div className="p-1 bg-info/10 rounded-lg mt-1">
                <Check size={18} className="text-info" />
              </div>
              <p className="text-neutral-700">
                <span className="font-bold">Get promoted at work</span> → Risk score could drop to 32
              </p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl border border-primary/20 shadow-sm">
              <div className="p-1 bg-primary/10 rounded-lg mt-1">
                <Check size={18} className="text-primary" />
              </div>
              <p className="text-neutral-700">
                <span className="font-bold">Maintain 24-month clean EMI record</span> → Unlocks premium loan rates
              </p>
            </div>
          </div>
        </div>

        {/* Correction Tickets */}
        <ProfileCorrectionTicket tickets={correctionTickets} />

        {/* Corrections Section */}
        {isEditing && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-primary shadow-xl mb-8 mt-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Edit2 size={24} className="text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-primary">Suggest Corrections</h2>
            </div>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-neutral-900 mb-2">
                  Is your income different?
                </label>
                <input
                  type="number"
                  placeholder="₹35,000"
                  className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:outline-none focus:border-primary text-neutral-900 bg-white shadow-sm transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-neutral-900 mb-2">
                  Explain any corrections
                </label>
                <textarea
                  placeholder="Help us understand any discrepancies..."
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:outline-none focus:border-primary text-neutral-900 bg-white shadow-sm transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark hover:scale-105 transition-all shadow-lg text-lg"
              >
                Submit Corrections
              </button>
            </form>
          </div>
        )}

        {/* Version History */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-primary/20 shadow-md hover:shadow-xl transition-all">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8">Profile Timeline</h2>
          <div className="space-y-6">
            <div className="flex items-center gap-4 pb-6 border-b-2 border-neutral-200">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-bold text-xl shadow-lg">
                1
              </div>
              <div className="flex-1">
                <p className="font-bold text-neutral-900 text-lg">Profile Updated</p>
                <p className="text-sm text-neutral-600 mt-1">Jan 10, 2025 • Income verified</p>
              </div>
              <div className="p-2 bg-success/10 rounded-lg">
                <Check size={20} className="text-success" />
              </div>
            </div>
            <div className="flex items-center gap-4 pb-6 border-b-2 border-neutral-200">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-info to-info/70 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                2
              </div>
              <div className="flex-1">
                <p className="font-bold text-neutral-900 text-lg">Credit Report Pulled</p>
                <p className="text-sm text-neutral-600 mt-1">Dec 28, 2024 • Score: 720</p>
              </div>
              <div className="p-2 bg-success/10 rounded-lg">
                <Check size={20} className="text-success" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-light to-primary flex items-center justify-center text-white font-bold text-xl shadow-lg">
                3
              </div>
              <div className="flex-1">
                <p className="font-bold text-neutral-900 text-lg">Initial Profiling</p>
                <p className="text-sm text-neutral-600 mt-1">Dec 15, 2024 • Profile created</p>
              </div>
              <div className="p-2 bg-success/10 rounded-lg">
                <Check size={20} className="text-success" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
