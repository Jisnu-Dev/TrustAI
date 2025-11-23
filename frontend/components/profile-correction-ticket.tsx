'use client'

import { AlertCircle, CheckCircle, Clock } from 'lucide-react'

interface CorrectionTicket {
  id: string
  attribute: string
  oldValue: string
  newValue: string
  reason: string
  status: 'pending' | 'verified' | 'rejected'
  submittedAt: string
  impactScore: number
}

interface ProfileCorrectionTicketProps {
  tickets: CorrectionTicket[]
}

export function ProfileCorrectionTicket({ tickets }: ProfileCorrectionTicketProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
        return <CheckCircle size={20} className="text-success" />
      case 'pending':
        return <Clock size={20} className="text-info" />
      default:
        return <AlertCircle size={20} className="text-error" />
    }
  }

  return (
    <div className="bg-white rounded-2xl p-8 border border-neutral-200">
      <h2 className="text-2xl font-semibold mb-6">Correction Requests</h2>
      
      {tickets.length === 0 ? (
        <p className="text-neutral-600">No pending corrections. Your profile is up to date.</p>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="border border-neutral-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 flex-1">
                  {getStatusIcon(ticket.status)}
                  <div className="flex-1">
                    <p className="font-semibold text-neutral-900">{ticket.attribute}</p>
                    <p className="text-sm text-neutral-600 mt-1">Reason: {ticket.reason}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ml-4 ${
                  ticket.status === 'verified' ? 'bg-success/10 text-success' :
                  ticket.status === 'pending' ? 'bg-info/10 text-info' :
                  'bg-error/10 text-error'
                }`}>
                  {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm mb-3">
                <div className="bg-neutral-50 p-3 rounded">
                  <p className="text-neutral-600">Previous Value</p>
                  <p className="font-semibold text-neutral-900">{ticket.oldValue}</p>
                </div>
                <div className="bg-neutral-50 p-3 rounded">
                  <p className="text-neutral-600">Proposed Value</p>
                  <p className="font-semibold text-neutral-900">{ticket.newValue}</p>
                </div>
                <div className="bg-neutral-50 p-3 rounded">
                  <p className="text-neutral-600">Impact Score</p>
                  <p className="font-semibold text-neutral-900">{ticket.impactScore}%</p>
                </div>
              </div>

              {ticket.status === 'pending' && (
                <p className="text-xs text-neutral-600">Submitted {ticket.submittedAt}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
