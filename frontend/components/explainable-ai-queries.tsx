'use client'

import { HelpCircle, ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface ExplainableQuery {
  feature: string
  importance: number
  question: string
  answer: string
}

interface ExplainableAIQueriesProps {
  queries: ExplainableQuery[]
  title?: string
}

export function ExplainableAIQueries({ queries, title = 'Understanding Key Factors' }: ExplainableAIQueriesProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  return (
    <div className="bg-white rounded-2xl p-8 border border-neutral-200">
      <h2 className="text-2xl font-semibold mb-6">{title}</h2>

      <div className="space-y-3">
        {queries.map((query, idx) => (
          <button
            key={idx}
            onClick={() => setExpandedId(expandedId === idx ? null : idx)}
            className="w-full text-left"
          >
            <div className="p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors border border-neutral-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <HelpCircle size={18} className="text-primary flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-medium text-neutral-900">{query.question}</p>
                    <p className="text-xs text-neutral-600 mt-1">Impact score: {query.importance}%</p>
                  </div>
                </div>
                <ChevronDown
                  size={20}
                  className={`text-neutral-600 flex-shrink-0 transition-transform ${
                    expandedId === idx ? 'rotate-180' : ''
                  }`}
                />
              </div>

              {expandedId === idx && (
                <div className="mt-4 pt-4 border-t border-neutral-200">
                  <p className="text-neutral-700 leading-relaxed">{query.answer}</p>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
