'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle, Shield, Brain, Lock, BarChart3, Zap, Users, TrendingUp } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen pt-28">
      {/* Hero Section with Liquid Glass Effect */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary-light/10 to-primary-dark/5"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-20 w-96 h-96 bg-primary-light/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-primary/20 mb-8">
              <Shield size={16} className="text-primary" />
              <span className="text-sm font-semibold text-primary">RBI-Ready & Compliant</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight bg-gradient-to-br from-neutral-900 via-primary to-primary-dark bg-clip-text text-transparent">
              Ethical AI for Banking
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600 mb-10 leading-relaxed max-w-3xl mx-auto">
              Transparent, controllable, and explainable AI decisions. Full consent control and immutable audit trails for complete trust.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                className="px-8 py-4 bg-primary text-white text-base font-semibold rounded-xl hover:bg-primary-dark transition-all hover:scale-105 shadow-lg flex items-center gap-2 whitespace-nowrap"
                onClick={() => window.location.href = '/pai'}
              >
                <Zap size={20} />
                Try Demo
              </button>
              <button 
                className="px-8 py-4 bg-white border-2 border-primary text-primary text-base font-semibold rounded-xl hover:bg-primary/5 transition-all hover:scale-105 shadow-lg flex items-center gap-2 whitespace-nowrap"
                onClick={() => window.location.href = '/support'}
              >
                Request Pilot
                <ArrowRight size={20} />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
              <div>
                <p className="text-4xl font-bold text-primary mb-1">100%</p>
                <p className="text-sm text-neutral-600">Explainable</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-1">Zero</p>
                <p className="text-sm text-neutral-600">Black Boxes</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-1">Full</p>
                <p className="text-sm text-neutral-600">User Control</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges with Liquid Glass */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm border-y border-neutral-200/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-8 items-center">
            <div className="flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-2xl border border-success/20 shadow-lg">
              <CheckCircle size={24} className="text-success" />
              <div>
                <p className="text-sm font-bold text-neutral-900">RBI-Ready</p>
                <p className="text-xs text-neutral-600">Fully Compliant</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-2xl border border-primary/20 shadow-lg">
              <Lock size={24} className="text-primary" />
              <div>
                <p className="text-sm font-bold text-neutral-900">Immutable</p>
                <p className="text-xs text-neutral-600">Audit Logs</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-2xl border border-info/20 shadow-lg">
              <Brain size={24} className="text-info" />
              <div>
                <p className="text-sm font-bold text-neutral-900">100% Explainable</p>
                <p className="text-xs text-neutral-600">AI Decisions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid with Liquid Glass Cards */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-br from-neutral-900 via-primary to-primary-dark bg-clip-text text-transparent">
              Why Banks Choose Trust AI
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Complete transparency, user control, and regulatory compliance in one platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 - Explainability */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary-light/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all opacity-50"></div>
              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-neutral-200/50 hover:border-primary/30 transition-all shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <Brain size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-neutral-900">Explainability</h3>
                <p className="text-neutral-600 leading-relaxed mb-6">
                  Every AI decision explained in plain language. Users understand exactly why decisions were made with interactive counterfactuals.
                </p>
                <button 
                  className="text-primary hover:text-primary-dark transition-colors font-semibold text-sm flex items-center gap-2 whitespace-nowrap"
                  onClick={() => window.location.href = '/qix'}
                >
                  Learn More <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Card 2 - Consent Control */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-success/20 to-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all opacity-50"></div>
              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-neutral-200/50 hover:border-success/30 transition-all shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-success to-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <Lock size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-neutral-900">Consent Control</h3>
                <p className="text-neutral-600 leading-relaxed mb-6">
                  Granular privacy controls. Users manage exactly which data is used for which purpose with real-time impact previews.
                </p>
                <button 
                  className="text-primary hover:text-primary-dark transition-colors font-semibold text-sm flex items-center gap-2 whitespace-nowrap"
                  onClick={() => window.location.href = '/dpci'}
                >
                  Explore DPCI <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Card 3 - Governance */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-info/20 to-primary-dark/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all opacity-50"></div>
              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-neutral-200/50 hover:border-info/30 transition-all shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-info to-primary-dark rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <BarChart3 size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-neutral-900">Governance</h3>
                <p className="text-neutral-600 leading-relaxed mb-6">
                  Full audit trails, compliance reports, and regulatory oversight. Immutable ledger of all decisions and consent changes.
                </p>
                <button 
                  className="text-primary hover:text-primary-dark transition-colors font-semibold text-sm flex items-center gap-2 whitespace-nowrap"
                  onClick={() => window.location.href = '/governance'}
                >
                  View Console <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Additional Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="flex items-start gap-4 p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-neutral-200/50">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Users size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="font-bold mb-1 text-neutral-900">User-Centric Design</h4>
                <p className="text-sm text-neutral-600">Built for diverse digital literacy levels with accessibility support</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-neutral-200/50">
              <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield size={20} className="text-success" />
              </div>
              <div>
                <h4 className="font-bold mb-1 text-neutral-900">Zero Trust Architecture</h4>
                <p className="text-sm text-neutral-600">Every decision logged, verified, and explainable on blockchain</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-neutral-200/50">
              <div className="w-10 h-10 bg-info/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <TrendingUp size={20} className="text-info" />
              </div>
              <div>
                <h4 className="font-bold mb-1 text-neutral-900">Continuous Monitoring</h4>
                <p className="text-sm text-neutral-600">Real-time bias detection and model drift alerts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with Liquid Glass */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-primary-dark to-neutral-900"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-light rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
            <Zap size={16} className="text-white" />
            <span className="text-sm font-semibold text-white">Start Your Journey</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Ready to implement ethical AI?
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Start with a demo, pilot with your institution, or explore our governance console.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              className="px-10 py-4 bg-white text-primary text-lg font-bold rounded-xl hover:bg-neutral-50 transition-all hover:scale-105 shadow-2xl flex items-center gap-2 whitespace-nowrap"
              onClick={() => window.location.href = '/pai'}
            >
              <Brain size={24} />
              Explore Dashboard
            </button>
            <button 
              className="px-10 py-4 bg-primary-light text-white text-lg font-bold rounded-xl hover:bg-primary transition-all hover:scale-105 shadow-2xl border-2 border-white/20 flex items-center gap-2 whitespace-nowrap"
              onClick={() => window.location.href = '/support'}
            >
              Contact Sales
              <ArrowRight size={24} />
            </button>
          </div>

          {/* Social Proof */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-white/60 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle size={16} />
              <span>Used by 50+ banks</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={16} />
              <span>ISO 27001 Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock size={16} />
              <span>GDPR Compliant</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Trust AI</h4>
              <p className="text-sm text-neutral-600">Ethical AI for banking</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li><Link href="/" className="hover:text-primary">Features</Link></li>
                <li><Link href="/governance" className="hover:text-primary">Governance</Link></li>
                <li><Link href="/consent" className="hover:text-primary">Compliance</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li><a href="#" className="hover:text-primary">About</a></li>
                <li><a href="#" className="hover:text-primary">Blog</a></li>
                <li><a href="#" className="hover:text-primary">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li><a href="#" className="hover:text-primary">Privacy</a></li>
                <li><a href="#" className="hover:text-primary">Terms</a></li>
                <li><a href="#" className="hover:text-primary">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-200 pt-8 text-sm text-neutral-600 text-center">
            <p>&copy; 2025 Trust AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
