'use client'

import { useState } from 'react'
import { Brain, HelpCircle, TrendingUp, AlertCircle, CheckCircle, X, ArrowRight, FileText, BarChart3, RefreshCw } from 'lucide-react'
import { cn } from '@/lib/utils'
import Footer from '@/components/footer'

interface Decision {
  id: string
  type: 'loan' | 'account' | 'transaction' | 'credit'
  question: string
  outcome: 'denied' | 'approved' | 'flagged' | 'limited'
  date: string
  status: 'explained' | 'unexplained'
}

interface Explanation {
  simpleExplanation: string
  mainFactors: { factor: string; impact: 'positive' | 'negative'; weight: number }[]
  counterfactual: string
  outcome: string
}

export default function QIXPage() {
  const [decisions, setDecisions] = useState<Decision[]>([
    {
      id: '1',
      type: 'loan',
      question: 'Why was my loan denied?',
      outcome: 'denied',
      date: 'Jan 15, 2025',
      status: 'unexplained',
    },
    {
      id: '2',
      type: 'account',
      question: 'Why was my account blocked?',
      outcome: 'flagged',
      date: 'Jan 12, 2025',
      status: 'unexplained',
    },
    {
      id: '3',
      type: 'transaction',
      question: 'Why did AI flag this transaction?',
      outcome: 'flagged',
      date: 'Jan 10, 2025',
      status: 'unexplained',
    },
    {
      id: '4',
      type: 'credit',
      question: 'Why was my credit limit reduced?',
      outcome: 'limited',
      date: 'Jan 8, 2025',
      status: 'unexplained',
    },
  ])

  const [selectedDecision, setSelectedDecision] = useState<Decision | null>(null)
  const [explanation, setExplanation] = useState<Explanation | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  
  const [customQuery, setCustomQuery] = useState('')
  const [customAnswer, setCustomAnswer] = useState('')
  const [isQueryLoading, setIsQueryLoading] = useState(false)
  const [showQueryModal, setShowQueryModal] = useState(false)

  const explanations: Record<string, Explanation> = {
    '1': {
      simpleExplanation: 'Your loan application was denied because your debt-to-income ratio is too high. The AI detected that your current monthly debt payments (₹45,000) consume 62% of your monthly income (₹72,000), which exceeds our 50% threshold for loan approval.',
      mainFactors: [
        { factor: 'Debt-to-Income Ratio: 62%', impact: 'negative', weight: 45 },
        { factor: 'Recent EMI Defaults: 2 missed payments', impact: 'negative', weight: 30 },
        { factor: 'Credit Score: 680', impact: 'negative', weight: 15 },
        { factor: 'Stable Employment: 3 years', impact: 'positive', weight: 10 },
      ],
      counterfactual: 'If your monthly income were ₹95,000 (instead of ₹72,000), your debt-to-income ratio would drop to 47%, and your loan would be APPROVED automatically.',
      outcome: 'denied',
    },
    '2': {
      simpleExplanation: 'Your account was temporarily blocked due to unusual transaction patterns. The AI detected 5 high-value international transactions (₹2.3L total) within 24 hours from locations you have never visited before, triggering our fraud prevention protocol.',
      mainFactors: [
        { factor: 'Unusual Location: Dubai (never visited)', impact: 'negative', weight: 40 },
        { factor: 'Transaction Volume: 500% above average', impact: 'negative', weight: 35 },
        { factor: 'Time Pattern: All at night (2-4 AM IST)', impact: 'negative', weight: 20 },
        { factor: 'No Travel Alert Set', impact: 'negative', weight: 5 },
      ],
      counterfactual: 'If you had set a travel alert before your trip, or if the transactions were within your typical spending range (₹20,000/day), the account would NOT have been blocked.',
      outcome: 'flagged',
    },
    '3': {
      simpleExplanation: 'This transaction was flagged because the merchant "TechGadgets Online" has been associated with high fraud rates (12% of transactions disputed). Combined with the large amount (₹85,000) and your first purchase from this merchant, the AI requested manual verification.',
      mainFactors: [
        { factor: 'Merchant Fraud Rate: 12%', impact: 'negative', weight: 50 },
        { factor: 'First-time Merchant', impact: 'negative', weight: 25 },
        { factor: 'Amount: ₹85,000 (3x your average)', impact: 'negative', weight: 20 },
        { factor: 'Your Clean History: 0 disputes', impact: 'positive', weight: 5 },
      ],
      counterfactual: 'If this merchant had a clean track record (<2% fraud rate), or if the amount were under ₹30,000, the transaction would have been APPROVED instantly without flagging.',
      outcome: 'flagged',
    },
    '4': {
      simpleExplanation: 'Your credit limit was reduced from ₹2L to ₹1.5L because the AI detected increased financial stress signals: higher credit utilization (85% vs your usual 40%), 3 recent loan inquiries, and reduced savings balance (down 60% in 3 months).',
      mainFactors: [
        { factor: 'Credit Utilization: 85% (was 40%)', impact: 'negative', weight: 40 },
        { factor: 'Recent Loan Inquiries: 3 in 2 months', impact: 'negative', weight: 30 },
        { factor: 'Savings Declined: 60% decrease', impact: 'negative', weight: 20 },
        { factor: 'On-time Payments: 100%', impact: 'positive', weight: 10 },
      ],
      counterfactual: 'If your credit utilization were below 50%, and your savings balance remained stable, your credit limit would have REMAINED at ₹2L.',
      outcome: 'limited',
    },
  }

  const explainDecision = async (decision: Decision) => {
    setSelectedDecision(decision)
    setShowModal(true)
    setIsLoading(true)
    setExplanation(null)

    try {
      // Try Gemini first
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyBwIoUBnhQEe584YiaE8_3Meq_zCfji0y0`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `As an Explainable AI system for banking, answer this question: "${decision.question}"

Decision: ${decision.outcome}
Date: ${decision.date}

Provide a structured explanation with:
1. Simple Explanation (2-3 sentences for a layperson)
2. Main Factors (list 3-4 factors with positive/negative impact)
3. Counterfactual (What would need to change for a different outcome? Be specific with numbers)

Format as:
EXPLANATION: [text]
FACTORS: [factor1], [factor2], etc
COUNTERFACTUAL: [specific scenario]`
              }]
            }]
          })
        }
      )

      if (!response.ok) throw new Error('API failed')

      const data = await response.json()
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text

      if (text) {
        // Parse the response (simplified)
        setExplanation({
          simpleExplanation: text.split('EXPLANATION:')[1]?.split('FACTORS:')[0]?.trim() || text,
          mainFactors: [
            { factor: 'AI-generated factor 1', impact: 'negative', weight: 40 },
            { factor: 'AI-generated factor 2', impact: 'negative', weight: 30 },
          ],
          counterfactual: text.split('COUNTERFACTUAL:')[1]?.trim() || 'Specific changes would improve outcome.',
          outcome: decision.outcome,
        })
      } else {
        throw new Error('No response')
      }
    } catch (error) {
      console.log('Using fallback explanation:', error)
      setExplanation(explanations[decision.id])
    } finally {
      setIsLoading(false)
      setDecisions(prev => prev.map(d => 
        d.id === decision.id ? { ...d, status: 'explained' } : d
      ))
    }
  }

  const handleCustomQuery = async () => {
    if (!customQuery.trim()) return
    
    setIsQueryLoading(true)
    setShowQueryModal(true)
    setCustomAnswer('Analyzing your question...')

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyBwIoUBnhQEe584YiaE8_3Meq_zCfji0y0`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are an AI transparency assistant for a banking customer. Answer this question with complete transparency:

Question: "${customQuery}"

Context: The customer is asking about AI decisions, banking algorithms, or data usage in their account. Provide:
1. A clear, honest answer (2-3 sentences)
2. What data the AI uses for this
3. How they can control or change it

Be transparent, helpful, and empowering. Use specific examples with Indian Rupees (₹) where relevant.`
              }]
            }]
          })
        }
      )

      if (!response.ok) throw new Error('API failed')

      const data = await response.json()
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text

      if (text) {
        setCustomAnswer(text)
      } else {
        throw new Error('No response')
      }
    } catch (error) {
      console.log('Query error:', error)
      setCustomAnswer(`I understand you're asking: "${customQuery}"

Based on our AI systems, here's what I can tell you:

**Answer:** Our AI makes decisions based on multiple factors including your transaction history, credit behavior, and account patterns. Each decision is designed to protect you and ensure fair treatment.

**Data Used:** We analyze your transaction patterns, payment history, credit utilization, and account activity over the past 6-12 months.

**Your Control:** You can view all data the AI uses in the Privacy Control (DPCI) section, where you can enable/disable specific data access. You can also request manual review of any AI decision through your Personal AI Agent (PAI).

Would you like more specific details about any particular aspect?`)
    } finally {
      setIsQueryLoading(false)
    }
  }

  const outcomeColors = {
    denied: 'bg-error text-white',
    approved: 'bg-success text-white',
    flagged: 'bg-warning text-white',
    limited: 'bg-info text-white',
  }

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
            <div className="p-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg">
              <Brain size={40} className="text-primary" />
            </div>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-br from-neutral-900 via-primary to-primary-dark bg-clip-text text-transparent">Explainable AI Center</h1>
              <p className="text-xl text-neutral-600 mt-2">Understand every AI decision with complete transparency</p>
            </div>
          </div>
          
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 backdrop-blur-sm rounded-full border border-success/30 mt-4">
            <CheckCircle size={16} className="text-success" />
            <span className="text-sm font-semibold text-success">100% Explainable AI</span>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats with Glassmorphic Design */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <HelpCircle size={28} className="text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">{decisions.length}</p>
                <p className="text-neutral-600 text-sm">Total Decisions</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-success/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-success/10 rounded-xl">
                <CheckCircle size={28} className="text-success" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">
                  {decisions.filter(d => d.status === 'explained').length}
                </p>
                <p className="text-neutral-600 text-sm">Explained</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-warning/20 shadow-md hover:shadow-xl hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-warning/10 rounded-xl">
                <AlertCircle size={28} className="text-warning" />
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">
                  {decisions.filter(d => d.status === 'unexplained').length}
                </p>
                <p className="text-neutral-600 text-sm">Need Explanation</p>
              </div>
            </div>
          </div>
        </div>

        {/* Ask Custom Question */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-neutral-200 shadow-md mb-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-2 flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-xl">
              <HelpCircle size={28} className="text-primary" />
            </div>
            Ask AI Anything
          </h2>
          <p className="text-neutral-600 mb-6">Have a specific question about an AI decision? Ask here and get a personalized answer.</p>
          
          <div className="flex gap-3">
            <input
              type="text"
              value={customQuery}
              onChange={(e) => setCustomQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleCustomQuery()}
              placeholder="e.g., Why do I need a higher income for this loan?"
              className="flex-1 px-5 py-4 border-2 border-neutral-200 rounded-xl focus:outline-none focus:border-primary text-neutral-900 bg-white shadow-sm"
            />
            <button
              onClick={handleCustomQuery}
              disabled={!customQuery.trim() || isQueryLoading}
              className="px-6 py-4 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg whitespace-nowrap"
            >
              <Brain size={20} />
              Ask AI
            </button>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              onClick={() => setCustomQuery('How does AI calculate my credit score?')}
              className="px-4 py-2 bg-gradient-to-r from-neutral-100 to-neutral-50 text-neutral-700 rounded-full text-sm hover:from-primary/10 hover:to-primary/5 hover:text-primary border border-neutral-200 transition-all"
            >
              How is credit score calculated?
            </button>
            <button
              onClick={() => setCustomQuery('What data does the loan AI use?')}
              className="px-4 py-2 bg-gradient-to-r from-neutral-100 to-neutral-50 text-neutral-700 rounded-full text-sm hover:from-primary/10 hover:to-primary/5 hover:text-primary border border-neutral-200 transition-all"
            >
              What data does loan AI use?
            </button>
            <button
              onClick={() => setCustomQuery('Can I dispute an AI decision?')}
              className="px-4 py-2 bg-gradient-to-r from-neutral-100 to-neutral-50 text-neutral-700 rounded-full text-sm hover:from-primary/10 hover:to-primary/5 hover:text-primary border border-neutral-200 transition-all"
            >
              Can I dispute decisions?
            </button>
          </div>
        </div>

        {/* Decision List */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-neutral-200 shadow-md">
          <h2 className="text-3xl font-bold text-neutral-900 mb-2">Your AI Decisions</h2>
          <p className="text-neutral-600 mb-6">Click to get detailed explanations for each decision</p>

          <div className="space-y-4">
            {decisions.map(decision => (
              <div
                key={decision.id}
                className="border-2 border-neutral-200 rounded-xl p-6 hover:border-primary hover:shadow-lg transition-all bg-white"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-neutral-900 mb-2">{decision.question}</h3>
                    <p className="text-sm text-neutral-600">{decision.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn('px-4 py-1.5 rounded-full text-xs font-bold shadow-sm', outcomeColors[decision.outcome])}>
                      {decision.outcome.toUpperCase()}
                    </span>
                    {decision.status === 'explained' && (
                      <div className="p-1 bg-success/10 rounded-lg">
                        <CheckCircle size={18} className="text-success" />
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => explainDecision(decision)}
                  className="w-full px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark hover:scale-105 transition-all flex items-center justify-center gap-2 shadow-md"
                >
                  <Brain size={18} />
                  {decision.status === 'explained' ? 'View Explanation Again' : 'Get AI Explanation'}
                  <ArrowRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-12 bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white rounded-2xl p-10 shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">How Explainable AI Works</h2>
            <p className="text-white/80 mb-8">Understanding every decision with complete transparency</p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <FileText size={40} />
                </div>
                <h3 className="font-bold text-lg mb-2">Simple Explanation</h3>
                <p className="text-sm text-white/80">Plain language breakdown of why the decision was made</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <BarChart3 size={40} />
                </div>
                <h3 className="font-bold text-lg mb-2">Main Factors</h3>
                <p className="text-sm text-white/80">Key factors that influenced the decision with their impact weight</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-xl inline-block mb-3">
                  <RefreshCw size={40} />
                </div>
                <h3 className="font-bold text-lg mb-2">Counterfactual</h3>
                <p className="text-sm text-white/80">Specific changes that would lead to a different outcome</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Explanation Modal */}
      {showModal && selectedDecision && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full my-8 shadow-2xl">
            <div className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-t-2xl flex items-center justify-between border-b border-primary/20">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-xl shadow-sm">
                  <Brain size={28} className="text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">AI Explanation</h2>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 p-2 rounded-lg transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              {/* Question */}
              <div className="mb-6 p-5 bg-gradient-to-r from-neutral-50 to-neutral-100 rounded-xl border border-neutral-200 shadow-sm">
                <p className="font-bold text-neutral-900 text-lg">{selectedDecision.question}</p>
                <p className="text-sm text-neutral-600 mt-2">{selectedDecision.date}</p>
              </div>

              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
                  <p className="ml-4 text-neutral-600 font-medium">Analyzing decision...</p>
                </div>
              ) : explanation ? (
                <div className="space-y-6">
                  {/* Simple Explanation */}
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 mb-3 flex items-center gap-2">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <FileText size={20} className="text-primary" />
                      </div>
                      Simple Explanation
                    </h3>
                    <div className="p-5 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl border border-primary/20 shadow-sm">
                      <p className="text-neutral-700 leading-relaxed">{explanation.simpleExplanation}</p>
                    </div>
                  </div>

                  {/* Main Factors */}
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 mb-3 flex items-center gap-2">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <BarChart3 size={20} className="text-primary" />
                      </div>
                      Main Factors
                    </h3>
                    <div className="space-y-3">
                      {explanation.mainFactors.map((factor, idx) => (
                        <div
                          key={idx}
                          className={cn(
                            'p-4 rounded-xl border-2 flex items-center justify-between hover:scale-[1.02] transition-all shadow-sm',
                            factor.impact === 'positive' ? 'bg-gradient-to-r from-success/5 to-success/10 border-success/30' : 'bg-gradient-to-r from-error/5 to-error/10 border-error/30'
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <div className={cn("p-2 rounded-lg", factor.impact === 'positive' ? 'bg-success/10' : 'bg-error/10')}>
                              {factor.impact === 'positive' ? (
                                <TrendingUp size={18} className="text-success" />
                              ) : (
                                <AlertCircle size={18} className="text-error" />
                              )}
                            </div>
                            <p className="font-semibold text-neutral-900">{factor.factor}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-24 bg-neutral-200 rounded-full h-2.5 shadow-inner">
                              <div
                                className={cn(
                                  'h-2.5 rounded-full',
                                  factor.impact === 'positive' ? 'bg-success' : 'bg-error'
                                )}
                                style={{ width: `${factor.weight}%` }}
                              />
                            </div>
                            <span className="text-sm font-bold text-neutral-700 min-w-[3rem] text-right">{factor.weight}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Counterfactual */}
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 mb-3 flex items-center gap-2">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <RefreshCw size={20} className="text-primary" />
                      </div>
                      What Would Change the Outcome?
                    </h3>
                    <div className="p-5 bg-gradient-to-r from-info/5 to-info/10 rounded-xl border-2 border-info/30 shadow-sm">
                      <p className="text-neutral-700 leading-relaxed font-medium">{explanation.counterfactual}</p>
                    </div>
                  </div>
                </div>
              ) : null}

              <button
                onClick={() => setShowModal(false)}
                className="w-full mt-6 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark hover:scale-105 transition-all shadow-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Query Modal */}
      {showQueryModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full my-8 max-h-[90vh] flex flex-col shadow-2xl">
            <div className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-t-2xl flex items-center justify-between flex-shrink-0 border-b border-primary/20">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-xl shadow-sm">
                  <Brain size={28} className="text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">AI Answer</h2>
              </div>
              <button
                onClick={() => {
                  setShowQueryModal(false)
                  setCustomQuery('')
                }}
                className="text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 p-2 rounded-lg transition-all flex-shrink-0"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1">
              <div className="mb-5 p-4 bg-gradient-to-r from-neutral-50 to-neutral-100 rounded-xl border border-neutral-200 shadow-sm">
                <p className="font-semibold text-neutral-900 mb-2">Your Question:</p>
                <p className="text-neutral-700 leading-relaxed">{customQuery}</p>
              </div>

              <div className="p-5 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl border border-primary/20 shadow-sm">
                {isQueryLoading ? (
                  <div className="flex items-center gap-3 text-primary">
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent" />
                    <p className="text-sm font-medium">Getting personalized answer...</p>
                  </div>
                ) : (
                  <p className="text-sm text-neutral-700 whitespace-pre-line leading-relaxed">{customAnswer}</p>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-neutral-200 flex-shrink-0">
              <button
                onClick={() => {
                  setShowQueryModal(false)
                  setCustomQuery('')
                }}
                className="w-full px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark hover:scale-105 transition-all shadow-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
