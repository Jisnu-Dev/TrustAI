'use client'

import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string | number
  subtitle?: string
  trend?: 'up' | 'down' | 'stable'
  trendValue?: string
  status?: 'good' | 'warning' | 'critical'
  icon?: React.ReactNode
}

export function GovernanceKPICard({
  title,
  value,
  subtitle,
  trend,
  trendValue,
  status = 'good',
  icon,
}: KPICardProps) {
  const statusColor = {
    good: 'bg-success/10 border-success/20',
    warning: 'bg-warning/10 border-warning/20',
    critical: 'bg-error/10 border-error/20',
  }[status]

  const trendIcon = {
    up: <TrendingUp size={16} className="text-error" />,
    down: <TrendingDown size={16} className="text-success" />,
    stable: <div className="w-4 h-4 rounded-full bg-neutral-400" />,
  }[trend || 'stable']

  return (
    <div className={`rounded-2xl p-6 border ${statusColor}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-neutral-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-neutral-900">{value}</p>
          {subtitle && <p className="text-xs text-neutral-600 mt-2">{subtitle}</p>}
        </div>
        {icon && <div className="flex-shrink-0">{icon}</div>}
      </div>
      {trend && trendValue && (
        <div className="flex items-center gap-2 text-xs font-medium">
          {trendIcon}
          <span className="text-neutral-600">{trendValue}</span>
        </div>
      )}
    </div>
  )
}
