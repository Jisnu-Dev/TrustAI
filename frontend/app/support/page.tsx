'use client'

import { MessageSquare, Upload, CheckCircle, Clock, Send, Tags as Tabs, Eye, Download } from 'lucide-react'
import { useState } from 'react'
import { DisputeForm } from '@/components/dispute-form'
import { AgentWorkspace } from '@/components/agent-workspace'

const demoTicket = {
  id: 'SUP-2025-001234',
  customerMessage: 'I was denied a loan, but I have been working at my current job for 5 years with a stable income. The decision seems unfair. Can you review why I was rejected?',
  suggestedReply: 'Thank you for reaching out. I\'ve reviewed your loan application decision (DEC-2025-001456) and the explainability analysis. Your application was declined primarily due to your current debt-to-income ratio of 46%, which exceeds our lending threshold of 43%. However, I see you have a strong employment history. I recommend: (1) Reducing your existing debt by ₹5,000-10,000 to bring your ratio below 43%, or (2) Waiting 2-3 months if you expect income growth. Once either condition is met, reapply and we will reconsider. The decision was fair and showed no bias across demographic groups.',
  explainabilityArtifacts: [
    'Feature Contribution Analysis (SHAP)',
    'Fairness Audit Report',
    'Decision Ledger Entry',
    'Cohort Comparison Analysis',
    'Counterfactual Scenarios',
  ],
}

export default function SupportPage() {
  const [view, setView] = useState<'submit' | 'agent'>('submit')
  const [formData, setFormData] = useState({
    type: 'dispute',
    subject: '',
    description: '',
  })

  const recentCases = [
    { id: 'SUP-001', type: 'Dispute', status: 'Resolved', date: 'Jan 10, 2025', ledgerId: '0x7f8c8d9e' },
    { id: 'SUP-002', type: 'Explanation Request', status: 'In Progress', date: 'Jan 8, 2025', ledgerId: '0x6e7d8c9b' },
    { id: 'SUP-003', type: 'Consent Issue', status: 'Resolved', date: 'Jan 5, 2025', ledgerId: '0x5d6c7b8a' },
  ]

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Support & Human Review</h1>
          <p className="text-neutral-600">Get help with decisions, disputes, or escalate to human agents with full explainability</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* View Selector */}
        <div className="mb-8 flex gap-4 border-b border-neutral-200">
          <button
            onClick={() => setView('submit')}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              view === 'submit'
                ? 'border-primary text-primary'
                : 'border-transparent text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Submit Request
          </button>
          <button
            onClick={() => setView('agent')}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              view === 'agent'
                ? 'border-primary text-primary'
                : 'border-transparent text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Agent Workspace (Demo)
          </button>
        </div>

        {view === 'submit' ? (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Support Form */}
            <div className="lg:col-span-2">
              <DisputeForm decisionId="DEC-2025-001456" decisionType="Loan Application Denied" />

              {/* FAQs */}
              <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm mt-8">
                <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  {[
                    { q: "How long does a human review take?", a: "Typically 24-48 hours. Priority disputes are reviewed within 4 hours. You'll receive updates via email and SMS." },
                    { q: "What happens after I dispute?", a: "Your dispute is assigned to a support agent who will review all explainability artifacts (SHAP contributions, fairness metrics, ledger records) and provide a detailed response with suggested next steps." },
                    { q: "Can I see what data was used?", a: "Yes! On your decision page, you can see the exact data inputs, their contribution to the decision, and run counterfactuals to see what would change the outcome." },
                    { q: "How is my data protected?", a: "All data is encrypted, PII is masked by default, and all access is logged immutably on the DCA ledger. You control what data is used via our consent matrix." },
                  ].map((faq, idx) => (
                    <details key={idx} className="group p-4 bg-neutral-50 rounded-lg cursor-pointer">
                      <summary className="font-medium text-neutral-900 flex items-center justify-between">
                        {faq.q}
                        <span className="text-primary group-open:rotate-180 transition-transform">↓</span>
                      </summary>
                      <p className="mt-3 text-neutral-600 text-sm leading-relaxed">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Support Info */}
              <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm">
                <h3 className="font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                  <MessageSquare size={20} className="text-primary" />
                  Support Info
                </h3>
                <div className="space-y-3 text-sm">
                  <p className="text-neutral-600">
                    <span className="font-medium text-neutral-900">Response Time:</span><br />
                    24-48 hours (4h priority)
                  </p>
                  <p className="text-neutral-600">
                    <span className="font-medium text-neutral-900">Available:</span><br />
                    Monday - Friday, 9 AM - 6 PM IST
                  </p>
                  <p className="text-neutral-600">
                    <span className="font-medium text-neutral-900">Email:</span><br />
                    support@trustai.io
                  </p>
                </div>
              </div>

              {/* Recent Cases */}
              <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm">
                <h3 className="font-semibold text-neutral-900 mb-4">Your Recent Cases</h3>
                <div className="space-y-3">
                  {recentCases.map((caseItem) => (
                    <div key={caseItem.id} className="p-3 bg-neutral-50 rounded-lg hover:border-primary border border-neutral-200 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-neutral-900 text-sm">{caseItem.id}</p>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          caseItem.status === 'Resolved' ? 'bg-success/10 text-success' : 'bg-info/10 text-info'
                        }`}>
                          {caseItem.status}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 mb-2">{caseItem.type} • {caseItem.date}</p>
                      <p className="text-xs font-mono text-neutral-500">Ledger: {caseItem.ledgerId}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* How It Works */}
              <div className="bg-gradient-to-br from-primary/10 to-primary-light/10 rounded-2xl p-6 border border-primary/20">
                <h3 className="font-semibold text-neutral-900 mb-3">How It Works</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                    <p className="text-neutral-700">Submit your dispute with context</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                    <p className="text-neutral-700">Agent reviews explainability artifacts</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                    <p className="text-neutral-700">Human decision is logged on ledger</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold flex-shrink-0">4</span>
                    <p className="text-neutral-700">You receive detailed explanation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <AgentWorkspace
              ticketId={demoTicket.id}
              customerMessage={demoTicket.customerMessage}
              suggestedReply={demoTicket.suggestedReply}
              explainabilityArtifacts={demoTicket.explainabilityArtifacts}
            />

            {/* SLA & Metadata */}
            <div className="grid lg:grid-cols-2 gap-8 mt-8">
              <div className="bg-white rounded-2xl p-6 border border-neutral-200">
                <h3 className="font-semibold text-neutral-900 mb-4">SLA & Ticket Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Ticket ID</span>
                    <span className="font-mono font-medium">{demoTicket.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Created</span>
                    <span className="font-medium">Jan 15, 2025, 2:30 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">SLA Target</span>
                    <span className="font-medium text-success">4 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Remaining</span>
                    <span className="font-medium">2 hours 15 mins</span>
                  </div>
                  <div className="w-full bg-neutral-200 rounded-full h-2 mt-2">
                    <div className="bg-success h-2 rounded-full" style={{ width: '55%' }} />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-neutral-200">
                <h3 className="font-semibold text-neutral-900 mb-4">Decision Under Review</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-neutral-600">Decision ID</p>
                    <p className="font-mono font-medium">DEC-2025-001456</p>
                  </div>
                  <div>
                    <p className="text-neutral-600">Decision Date</p>
                    <p className="font-medium">Jan 15, 2025, 10:30 AM</p>
                  </div>
                  <div>
                    <p className="text-neutral-600">Ledger Reference</p>
                    <p className="font-mono text-xs font-medium truncate">0x7f8c8d9e0f1a2b3c4d5e6f7g8h9i0j1k</p>
                  </div>
                  <button className="w-full mt-4 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors text-sm font-medium flex items-center justify-center gap-2">
                    <Eye size={16} /> View Decision
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
