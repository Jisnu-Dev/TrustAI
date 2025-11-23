'use client'

import { Activity, Lock, Eye, AlertCircle, CheckCircle, Zap } from 'lucide-react'

interface ActivityEvent {
  id: string
  type: 'decision' | 'consent' | 'access' | 'alert' | 'correction'
  title: string
  description: string
  timestamp: string
  ledgerId?: string
  paiAction?: boolean
}

interface RealTimeActivityFeedProps {
  events: ActivityEvent[]
}

export function RealTimeActivityFeed({ events }: RealTimeActivityFeedProps) {
  const getIcon = (type: string, paiAction?: boolean) => {
    if (paiAction) {
      return <Zap size={18} className="text-warning" />
    }
    switch (type) {
      case 'decision':
        return <CheckCircle size={18} className="text-success" />
      case 'consent':
        return <Lock size={18} className="text-primary" />
      case 'access':
        return <Eye size={18} className="text-info" />
      case 'alert':
        return <AlertCircle size={18} className="text-error" />
      default:
        return <Activity size={18} className="text-neutral-600" />
    }
  }

  return (
    <div className="bg-white rounded-2xl p-8 border border-neutral-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Activity Feed</h2>
        <span className="text-xs font-medium text-neutral-600">Real-time updates</span>
      </div>

      <div className="space-y-4">
        {events.map((event) => (
          <div key={event.id} className="flex items-start gap-4 pb-4 border-b border-neutral-200 last:border-0">
            <div className="flex-shrink-0 mt-1">
              {getIcon(event.type, event.paiAction)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-semibold text-neutral-900">{event.title}</p>
                {event.paiAction && (
                  <span className="px-2 py-0.5 bg-warning/10 text-warning text-xs font-medium rounded">
                    PAI Mediated
                  </span>
                )}
              </div>
              <p className="text-sm text-neutral-600">{event.description}</p>
              <div className="flex items-center gap-4 mt-2">
                <p className="text-xs text-neutral-500">{event.timestamp}</p>
                {event.ledgerId && (
                  <p className="text-xs font-mono text-neutral-500 truncate">ID: {event.ledgerId}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
