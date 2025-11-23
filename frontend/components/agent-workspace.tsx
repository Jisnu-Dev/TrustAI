'use client'

import { Copy, CheckCircle, MessageSquare } from 'lucide-react'
import { useState } from 'react'

interface AgentWorkspaceProps {
  ticketId: string
  customerMessage: string
  suggestedReply: string
  explainabilityArtifacts: string[]
}

export function AgentWorkspace({
  ticketId,
  customerMessage,
  suggestedReply,
  explainabilityArtifacts,
}: AgentWorkspaceProps) {
  const [customReply, setCustomReply] = useState(suggestedReply)
  const [copied, setCopied] = useState(false)

  const copyReply = () => {
    navigator.clipboard.writeText(customReply)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white rounded-2xl p-8 border border-neutral-200">
      <h2 className="text-2xl font-semibold mb-6">Support Agent Workspace</h2>

      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        {/* Customer Message */}
        <div className="lg:col-span-2">
          <h3 className="font-semibold text-neutral-900 mb-4">Ticket #{ticketId}</h3>
          <div className="space-y-6">
            <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
              <p className="text-sm font-medium text-neutral-600 mb-2">Customer Message</p>
              <p className="text-neutral-700 leading-relaxed">{customerMessage}</p>
            </div>

            <div>
              <p className="text-sm font-medium text-neutral-600 mb-3">Suggested AI Reply (Editable)</p>
              <textarea
                value={customReply}
                onChange={(e) => setCustomReply(e.target.value)}
                className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                rows={6}
              />
              <button
                onClick={copyReply}
                className="mt-3 flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark"
              >
                {copied ? (
                  <>
                    <CheckCircle size={16} /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={16} /> Copy to send
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Explainability Artifacts */}
        <div>
          <h3 className="font-semibold text-neutral-900 mb-4">Artifacts</h3>
          <div className="space-y-3">
            {explainabilityArtifacts.map((artifact, idx) => (
              <div key={idx} className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 hover:border-primary transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  <MessageSquare size={18} className="text-primary flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-neutral-900 text-sm">{artifact}</p>
                    <p className="text-xs text-neutral-600 mt-1">Click to view</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <button className="flex-1 px-6 py-3 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors font-medium">
          Save as Draft
        </button>
        <button className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium">
          Send Reply
        </button>
      </div>
    </div>
  )
}
