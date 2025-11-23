'use client'

import { useState } from 'react'
import { Bell, CheckCircle, AlertTriangle, Shield, Lock, Database, Brain, X, Filter, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import Footer from '@/components/footer'

interface Notification {
  id: string
  type: 'data-access' | 'ai-decision' | 'consent' | 'fraud'
  title: string
  message: string
  timestamp: string
  read: boolean
  severity: 'info' | 'warning' | 'critical'
  actionUrl?: string
}

export default function NotificationCenterPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'fraud',
      title: 'Card Blocked: Suspicious Activity',
      message: 'Your card ending in 5678 was blocked due to unusual international transactions in Dubai. Total amount: ₹2.3L in 24 hours.',
      timestamp: '2 minutes ago',
      read: false,
      severity: 'critical',
      actionUrl: '/fraud-explanation',
    },
    {
      id: '2',
      type: 'ai-decision',
      title: 'Loan Application Denied',
      message: 'Your loan application #LA-2025-001 was denied due to high debt-to-income ratio (62%). Click to view detailed explanation.',
      timestamp: '1 hour ago',
      read: false,
      severity: 'warning',
      actionUrl: '/qix',
    },
    {
      id: '3',
      type: 'data-access',
      title: 'Credit Bureau Data Accessed',
      message: 'Risk Assessment Module accessed your credit bureau data for loan processing. All usage logged in audit trail.',
      timestamp: '3 hours ago',
      read: false,
      severity: 'info',
      actionUrl: '/audit-log',
    },
    {
      id: '4',
      type: 'consent',
      title: 'Consent Granted: Transaction History',
      message: 'You granted access to transaction history for loan processing via your Personal AI Agent (PAI).',
      timestamp: '3 hours ago',
      read: true,
      severity: 'info',
      actionUrl: '/dpci',
    },
    {
      id: '5',
      type: 'ai-decision',
      title: 'Credit Limit Reduced',
      message: 'Your credit limit was reduced from ₹2L to ₹1.5L due to increased utilization (85%). View explanation for details.',
      timestamp: '2 days ago',
      read: true,
      severity: 'warning',
      actionUrl: '/qix',
    },
    {
      id: '6',
      type: 'fraud',
      title: 'Transaction Flagged for Review',
      message: 'Transaction to TechGadgets Online (₹85,000) flagged due to merchant fraud rate (12%). Pending verification.',
      timestamp: '3 days ago',
      read: true,
      severity: 'warning',
      actionUrl: '/fraud-explanation',
    },
    {
      id: '7',
      type: 'data-access',
      title: 'Spending Patterns Analyzed',
      message: 'Marketing AI Module accessed your spending pattern data for personalized offers. You can revoke this consent anytime.',
      timestamp: '5 days ago',
      read: true,
      severity: 'info',
      actionUrl: '/dpci',
    },
    {
      id: '8',
      type: 'consent',
      title: 'Consent Revoked: Location Data',
      message: 'You successfully revoked access to location data for spending insights via DPCI.',
      timestamp: '1 week ago',
      read: true,
      severity: 'info',
      actionUrl: '/dpci',
    },
    {
      id: '9',
      type: 'ai-decision',
      title: 'Account Temporarily Blocked',
      message: 'Unusual transaction patterns detected - account blocked for security. Block lifted after verification.',
      timestamp: '1 week ago',
      read: true,
      severity: 'critical',
      actionUrl: '/fraud-explanation',
    },
    {
      id: '10',
      type: 'consent',
      title: 'Consent Granted: Biometric Data',
      message: 'You granted access to biometric authentication data via your PAI. This enables faster and more secure logins.',
      timestamp: '2 weeks ago',
      read: true,
      severity: 'info',
      actionUrl: '/pai',
    },
  ])

  const [filterType, setFilterType] = useState<string>('all')
  const [showUnreadOnly, setShowUnreadOnly] = useState(false)

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'fraud': return <Shield size={24} className="text-error" />
      case 'ai-decision': return <Brain size={24} className="text-primary" />
      case 'data-access': return <Database size={24} className="text-info" />
      case 'consent': return <Lock size={24} className="text-success" />
      default: return <Bell size={24} />
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'fraud': return 'Fraud Alert'
      case 'ai-decision': return 'AI Decision'
      case 'data-access': return 'Data Access'
      case 'consent': return 'Consent Change'
      default: return type
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'fraud': return 'bg-error text-white'
      case 'ai-decision': return 'bg-primary text-white'
      case 'data-access': return 'bg-info text-white'
      case 'consent': return 'bg-success text-white'
      default: return 'bg-neutral-500 text-white'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-l-4 border-l-error'
      case 'warning': return 'border-l-4 border-l-warning'
      case 'info': return 'border-l-4 border-l-info'
      default: return 'border-l-4 border-l-neutral-300'
    }
  }

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const clearAll = () => {
    if (confirm('Are you sure you want to clear all notifications?')) {
      setNotifications([])
    }
  }

  const filteredNotifications = notifications.filter(n => {
    const matchesType = filterType === 'all' || n.type === filterType
    const matchesRead = !showUnreadOnly || !n.read
    return matchesType && matchesRead
  })

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="min-h-screen pt-28">
      {/* Hero Header with Gradient Background */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-primary/10 via-primary-light/5 to-primary-dark/10">
        {/* Animated Background Circles */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-primary-light/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg relative">
              <Bell size={40} className="text-primary" />
              {unreadCount > 0 && (
                <div className="absolute -top-2 -right-2 w-7 h-7 bg-error rounded-full flex items-center justify-center shadow-lg animate-pulse">
                  <span className="text-white text-xs font-bold">{unreadCount}</span>
                </div>
              )}
            </div>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-br from-neutral-900 via-primary to-primary-dark bg-clip-text text-transparent">Notification Center</h1>
              <p className="text-xl text-neutral-600 mt-2">Centralized transparency for all AI decisions and data usage</p>
            </div>
          </div>
          
          {/* Active Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 backdrop-blur-sm rounded-full border border-success/30 mt-4">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-success">Real-Time Monitoring Active</span>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats with Glassmorphic Design */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Bell size={28} className="text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">{notifications.length}</p>
                <p className="text-neutral-600 text-sm">Total Notifications</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-error/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-error/10 rounded-xl">
                <AlertTriangle size={28} className="text-error" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">{unreadCount}</p>
                <p className="text-neutral-600 text-sm">Unread</p>
              </div>
            </div>
            {unreadCount > 0 && (
              <div className="mt-3 px-3 py-1 bg-error/10 rounded-lg text-xs font-semibold text-error inline-block">
                Needs Attention
              </div>
            )}
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-error/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-error/10 rounded-xl">
                <Shield size={28} className="text-error" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">
                  {notifications.filter(n => n.type === 'fraud').length}
                </p>
                <p className="text-neutral-600 text-sm">Fraud Alerts</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Brain size={28} className="text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">
                  {notifications.filter(n => n.type === 'ai-decision').length}
                </p>
                <p className="text-neutral-600 text-sm">AI Decisions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters & Actions */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200 shadow-md mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterType('all')}
                className={cn(
                  'px-4 py-2 rounded-xl font-semibold transition-all shadow-sm',
                  filterType === 'all'
                    ? 'bg-primary text-white hover:scale-105'
                    : 'bg-gradient-to-r from-neutral-100 to-neutral-50 text-neutral-700 hover:from-primary/10 hover:to-primary/5 hover:text-primary border border-neutral-200'
                )}
              >
                All ({notifications.length})
              </button>
              <button
                onClick={() => setFilterType('fraud')}
                className={cn(
                  'px-4 py-2 rounded-xl font-semibold transition-all shadow-sm',
                  filterType === 'fraud'
                    ? 'bg-error text-white hover:scale-105'
                    : 'bg-gradient-to-r from-neutral-100 to-neutral-50 text-neutral-700 hover:from-error/10 hover:to-error/5 hover:text-error border border-neutral-200'
                )}
              >
                Fraud ({notifications.filter(n => n.type === 'fraud').length})
              </button>
              <button
                onClick={() => setFilterType('ai-decision')}
                className={cn(
                  'px-4 py-2 rounded-xl font-semibold transition-all shadow-sm',
                  filterType === 'ai-decision'
                    ? 'bg-primary text-white hover:scale-105'
                    : 'bg-gradient-to-r from-neutral-100 to-neutral-50 text-neutral-700 hover:from-primary/10 hover:to-primary/5 hover:text-primary border border-neutral-200'
                )}
              >
                AI Decisions ({notifications.filter(n => n.type === 'ai-decision').length})
              </button>
              <button
                onClick={() => setFilterType('data-access')}
                className={cn(
                  'px-4 py-2 rounded-xl font-semibold transition-all shadow-sm',
                  filterType === 'data-access'
                    ? 'bg-info text-white hover:scale-105'
                    : 'bg-gradient-to-r from-neutral-100 to-neutral-50 text-neutral-700 hover:from-info/10 hover:to-info/5 hover:text-info border border-neutral-200'
                )}
              >
                Data Access ({notifications.filter(n => n.type === 'data-access').length})
              </button>
              <button
                onClick={() => setFilterType('consent')}
                className={cn(
                  'px-4 py-2 rounded-xl font-semibold transition-all shadow-sm',
                  filterType === 'consent'
                    ? 'bg-success text-white hover:scale-105'
                    : 'bg-gradient-to-r from-neutral-100 to-neutral-50 text-neutral-700 hover:from-success/10 hover:to-success/5 hover:text-success border border-neutral-200'
                )}
              >
                Consents ({notifications.filter(n => n.type === 'consent').length})
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowUnreadOnly(!showUnreadOnly)}
                className={cn(
                  'px-4 py-2 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-sm whitespace-nowrap',
                  showUnreadOnly
                    ? 'bg-primary text-white hover:scale-105'
                    : 'bg-gradient-to-r from-neutral-100 to-neutral-50 text-neutral-700 hover:from-primary/10 hover:to-primary/5 border border-neutral-200'
                )}
              >
                <Filter size={18} />
                Unread Only
              </button>
              <button
                onClick={markAllAsRead}
                className="px-4 py-2 bg-success text-white rounded-xl font-semibold hover:bg-success/90 hover:scale-105 transition-all flex items-center gap-2 shadow-md whitespace-nowrap"
              >
                <CheckCircle size={18} />
                Mark All Read
              </button>
              <button
                onClick={clearAll}
                className="px-4 py-2 bg-error text-white rounded-xl font-semibold hover:bg-error/90 hover:scale-105 transition-all flex items-center gap-2 shadow-md whitespace-nowrap"
              >
                <Trash2 size={18} />
                Clear All
              </button>
            </div>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 border border-neutral-200 shadow-md text-center">
              <div className="p-4 bg-primary/10 rounded-2xl inline-block mb-4">
                <Bell size={64} className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-2">No Notifications</h3>
              <p className="text-neutral-600">You're all caught up!</p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={cn(
                  'bg-white/90 backdrop-blur-sm rounded-2xl p-6 border-2 transition-all hover:shadow-xl',
                  notification.read ? 'border-neutral-200' : 'border-primary/30 bg-gradient-to-r from-primary/5 to-primary/10 shadow-md',
                  getSeverityColor(notification.severity)
                )}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1 p-2 bg-white rounded-xl shadow-sm">
                    {getTypeIcon(notification.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold text-neutral-900">{notification.title}</h3>
                          {!notification.read && (
                            <span className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
                          )}
                        </div>
                        <span className={cn('inline-block px-3 py-1.5 rounded-full text-xs font-bold shadow-sm', getTypeColor(notification.type))}>
                          {getTypeLabel(notification.type)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="p-2 text-neutral-400 hover:text-error hover:bg-error/10 rounded-xl transition-all"
                          title="Delete"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    </div>

                    <p className="text-neutral-700 mb-4 leading-relaxed">{notification.message}</p>

                    <div className="flex items-center justify-between">
                      <p className="text-sm text-neutral-500 font-medium">{notification.timestamp}</p>
                      <div className="flex gap-2">
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="px-4 py-2 bg-gradient-to-r from-neutral-100 to-neutral-50 text-neutral-700 text-sm rounded-xl hover:from-success/10 hover:to-success/5 hover:text-success border border-neutral-200 font-semibold transition-all"
                          >
                            Mark as Read
                          </button>
                        )}
                        {notification.actionUrl && (
                          <a
                            href={notification.actionUrl}
                            className="px-4 py-2 bg-primary text-white text-sm rounded-xl hover:bg-primary-dark hover:scale-105 font-semibold transition-all shadow-md"
                            style={{ color: '#ffffff' }}
                          >
                            View Details
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Info */}
        <div className="mt-12 bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white rounded-2xl p-10 shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">Why Centralized Notifications?</h2>
            <p className="text-white/80 mb-8">Complete transparency in one unified dashboard</p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <Shield size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Complete Transparency</h3>
                <p className="text-sm text-white/80">Every AI decision and data access event tracked in one place</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <Bell size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Real-time Alerts</h3>
                <p className="text-sm text-white/80">Instant notifications for fraud, decisions, and consent changes</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <CheckCircle size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Full Control</h3>
                <p className="text-sm text-white/80">Filter, manage, and take action on notifications easily</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
