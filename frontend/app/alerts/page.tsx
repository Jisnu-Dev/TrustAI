'use client'

import { AlertCircle, CheckCircle, Info, TrendingDown, MessageSquare, Bell } from 'lucide-react'
import { RealTimeActivityFeed } from '@/components/real-time-activity-feed'

const activityEvents = [
  {
    id: '1',
    type: 'decision' as const,
    title: 'Loan Decision Approved',
    description: 'Your application for ₹500,000 has been approved at 8.5% interest rate.',
    timestamp: '2 hours ago',
    ledgerId: '0x7f8c8d9e0f1a2b3c4d5e6f',
  },
  {
    id: '2',
    type: 'alert' as const,
    title: 'Fraud Detection Alert (PAI Mediated)',
    description: 'Unusual transaction detected. PAI verified and allowed the transaction.',
    timestamp: '4 hours ago',
    paiAction: true,
  },
  {
    id: '3',
    type: 'consent' as const,
    title: 'Consent Updated',
    description: 'You disabled marketing communications. Change recorded on ledger.',
    timestamp: '1 day ago',
    ledgerId: '0x6e7d8c9b0a1f2g3h4i5j6k',
  },
  {
    id: '4',
    type: 'access' as const,
    title: 'Data Access Request',
    description: 'Your transaction history was accessed for fraud monitoring.',
    timestamp: '2 days ago',
  },
]

interface Alert {
  id: string
  type: 'info' | 'warning' | 'error'
  title: string
  description: string
  timestamp: string
  action?: string
}

export default function AlertsPage() {
  const alerts: Alert[] = [
    {
      id: '1',
      type: 'warning',
      title: 'New Loan Decision',
      description: 'Your loan application for ₹500,000 has been approved. Review the decision details.',
      timestamp: '2 hours ago',
      action: 'View Decision',
    },
    {
      id: '2',
      type: 'info',
      title: 'Spending Alert',
      description: 'Your shopping expense this month is 20% higher than usual. Consider reducing discretionary spending.',
      timestamp: '5 hours ago',
    },
    {
      id: '3',
      type: 'warning',
      title: 'Consent Expiring',
      description: 'Your consent for fraud detection expires in 30 days. Please review and renew.',
      timestamp: '1 day ago',
      action: 'Renew Consent',
    },
    {
      id: '4',
      type: 'info',
      title: 'Profile Updated',
      description: 'Your financial profile has been refreshed based on recent transactions.',
      timestamp: '2 days ago',
    },
  ]

  const getIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <AlertCircle size={20} className="text-error" />
      case 'warning':
        return <TrendingDown size={20} className="text-warning" />
      default:
        return <Info size={20} className="text-info" />
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Alerts & Notifications</h1>
          <p className="text-neutral-600">Stay informed about your AI interactions and account changes</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-neutral-200">
            <p className="text-sm font-medium text-neutral-600 mb-2">New Alerts</p>
            <p className="text-3xl font-bold text-warning">2</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-neutral-200">
            <p className="text-sm font-medium text-neutral-600 mb-2">This Week</p>
            <p className="text-3xl font-bold text-neutral-900">7</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-neutral-200">
            <p className="text-sm font-medium text-neutral-600 mb-2">Resolved</p>
            <p className="text-3xl font-bold text-success">12</p>
          </div>
        </div>

        {/* Real-Time Activity Feed */}
        <RealTimeActivityFeed events={activityEvents} />

        {/* Traditional Alerts */}
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-6">Notifications</h2>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-white rounded-2xl p-6 border border-neutral-200 hover:border-primary hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">{getIcon(alert.type)}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-neutral-900">{alert.title}</h3>
                    <p className="text-neutral-600 mt-1">{alert.description}</p>
                    <p className="text-xs text-neutral-500 mt-3">{alert.timestamp}</p>
                  </div>
                  {alert.action && (
                    <button className="flex-shrink-0 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors whitespace-nowrap">
                      {alert.action}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
