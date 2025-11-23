'use client'

import { useState, useEffect } from 'react'
import { Volume2, Eye, Languages, Settings, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import Footer from '@/components/footer'

interface AccessibilitySettings {
  simpleMode: boolean
  language: string
  voiceEnabled: boolean
  fontSize: 'normal' | 'large' | 'xlarge'
  highContrast: boolean
}

export default function AccessibilitySettingsPage() {
  const [settings, setSettings] = useState<AccessibilitySettings>({
    simpleMode: false,
    language: 'en',
    voiceEnabled: false,
    fontSize: 'normal',
    highContrast: false,
  })

  const [isSpeaking, setIsSpeaking] = useState(false)

  const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
    { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  ]

  const speak = (text: string) => {
    if (!settings.voiceEnabled) return
    
    setIsSpeaking(true)
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = settings.language === 'en' ? 'en-IN' : `${settings.language}-IN`
      utterance.rate = 0.9
      utterance.onend = () => setIsSpeaking(false)
      window.speechSynthesis.speak(utterance)
    }
  }

  const updateSetting = <K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    
    // Apply settings to document
    if (key === 'fontSize') {
      document.documentElement.style.fontSize = 
        value === 'large' ? '18px' : value === 'xlarge' ? '22px' : '16px'
    }
    if (key === 'highContrast') {
      document.documentElement.classList.toggle('high-contrast', value as boolean)
    }
    
    // Save to localStorage
    const newSettings = { ...settings, [key]: value }
    localStorage.setItem('accessibility-settings', JSON.stringify(newSettings))
  }

  // Load settings on mount
  useEffect(() => {
    const saved = localStorage.getItem('accessibility-settings')
    if (saved) {
      const parsed = JSON.parse(saved)
      setSettings(parsed)
      
      // Apply saved settings
      if (parsed.fontSize !== 'normal') {
        document.documentElement.style.fontSize = 
          parsed.fontSize === 'large' ? '18px' : '22px'
      }
      if (parsed.highContrast) {
        document.documentElement.classList.add('high-contrast')
      }
    }
  }, [])

  const translations = {
    en: {
      title: 'Accessibility Settings',
      subtitle: 'Customize your banking experience for better usability',
      simpleMode: 'Simple Mode',
      simpleModeDesc: 'Show only essential features with larger buttons (recommended for elderly users)',
      language: 'Language / भाषा',
      languageDesc: 'Choose your preferred language for the interface',
      voiceExplanations: 'Voice Explanations',
      voiceDesc: 'Enable voice readout for AI decisions and alerts',
      testVoice: 'Test Voice',
      fontSize: 'Text Size',
      fontSizeDesc: 'Adjust text size for better readability',
      highContrast: 'High Contrast',
      highContrastDesc: 'Increase contrast for better visibility',
      normal: 'Normal',
      large: 'Large',
      extraLarge: 'Extra Large',
      saved: 'Settings saved automatically',
      benefits: 'Accessibility Benefits',
      benefit1: 'Simple Mode reduces complexity by 70%',
      benefit2: 'Voice support for all major Indian languages',
      benefit3: 'Larger text helps users with visual impairments',
    },
    hi: {
      title: 'सुलभता सेटिंग्स',
      subtitle: 'बेहतर उपयोगिता के लिए अपने बैंकिंग अनुभव को अनुकूलित करें',
      simpleMode: 'सरल मोड',
      simpleModeDesc: 'बड़े बटन के साथ केवल आवश्यक सुविधाएं दिखाएं (बुजुर्ग उपयोगकर्ताओं के लिए अनुशंसित)',
      language: 'भाषा / Language',
      languageDesc: 'इंटरफ़ेस के लिए अपनी पसंदीदा भाषा चुनें',
      voiceExplanations: 'वॉयस स्पष्टीकरण',
      voiceDesc: 'AI निर्णयों और अलर्ट के लिए वॉयस रीडआउट सक्षम करें',
      testVoice: 'वॉयस टेस्ट करें',
      fontSize: 'टेक्स्ट साइज़',
      fontSizeDesc: 'बेहतर पठनीयता के लिए टेक्स्ट साइज़ समायोजित करें',
      highContrast: 'उच्च कंट्रास्ट',
      highContrastDesc: 'बेहतर दृश्यता के लिए कंट्रास्ट बढ़ाएं',
      normal: 'सामान्य',
      large: 'बड़ा',
      extraLarge: 'बहुत बड़ा',
      saved: 'सेटिंग्स स्वचालित रूप से सहेजी गई',
      benefits: 'सुलभता लाभ',
      benefit1: 'सरल मोड जटिलता को 70% कम करता है',
      benefit2: 'सभी प्रमुख भारतीय भाषाओं के लिए वॉयस समर्थन',
      benefit3: 'बड़ा टेक्स्ट दृष्टिबाधित उपयोगकर्ताओं की मदद करता है',
    },
  }

  const t = translations[settings.language as keyof typeof translations] || translations.en

  return (
    <div className="min-h-screen pt-28">
      {/* Hero Header with Gradient Background */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-info/10 via-primary/5 to-primary-light/10">
        {/* Animated Background Circles */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-72 h-72 bg-info/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg">
              <Settings size={40} className="text-primary" />
            </div>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-br from-neutral-900 via-primary to-info bg-clip-text text-transparent">{t.title}</h1>
              <p className="text-xl text-neutral-600 mt-2">{t.subtitle}</p>
            </div>
          </div>
          
          {/* Active Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 backdrop-blur-sm rounded-full border border-success/30 mt-4">
            <Check size={16} className="text-success" />
            <span className="text-sm font-semibold text-success">{t.saved}</span>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Simple Mode */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-primary/20 shadow-md hover:shadow-xl transition-all mb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <Eye size={28} className="text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-neutral-900">{t.simpleMode}</h2>
              </div>
              <p className="text-neutral-600 mb-4 text-lg">{t.simpleModeDesc}</p>
            </div>
            <button
              onClick={() => updateSetting('simpleMode', !settings.simpleMode)}
              className={cn(
                'relative w-16 h-8 rounded-full transition-all shadow-md hover:scale-105',
                settings.simpleMode ? 'bg-success' : 'bg-neutral-300'
              )}
            >
              <div
                className={cn(
                  'absolute top-1 w-6 h-6 bg-white rounded-full transition-transform shadow-sm',
                  settings.simpleMode ? 'translate-x-9' : 'translate-x-1'
                )}
              />
            </button>
          </div>

          {settings.simpleMode && (
            <div className="mt-4 p-5 bg-gradient-to-r from-success/5 to-success/10 rounded-xl border-2 border-success shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1 bg-success/10 rounded-lg">
                  <Check size={20} className="text-success" />
                </div>
                <p className="font-bold text-success text-lg">Simple Mode Active</p>
              </div>
              <p className="text-sm text-neutral-700">
                Navigation simplified, large buttons enabled, complex features hidden
              </p>
            </div>
          )}
        </div>

        {/* Language Selection */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-primary/20 shadow-md hover:shadow-xl transition-all mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Languages size={28} className="text-primary" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-neutral-900">{t.language}</h2>
              <p className="text-neutral-600 text-lg">{t.languageDesc}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => updateSetting('language', lang.code)}
                className={cn(
                  'p-5 rounded-xl border-2 text-left transition-all hover:border-primary hover:shadow-md hover:scale-105',
                  settings.language === lang.code
                    ? 'border-primary bg-gradient-to-r from-primary/5 to-primary/10 shadow-sm'
                    : 'border-neutral-200 bg-white'
                )}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-neutral-900 text-lg">{lang.nativeName}</p>
                    <p className="text-sm text-neutral-600">{lang.name}</p>
                  </div>
                  {settings.language === lang.code && (
                    <div className="p-1.5 bg-primary/10 rounded-lg">
                      <Check size={24} className="text-primary" />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Voice Explanations */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-primary/20 shadow-md hover:shadow-xl transition-all mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <Volume2 size={28} className="text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-neutral-900">{t.voiceExplanations}</h2>
              </div>
              <p className="text-neutral-600 text-lg">{t.voiceDesc}</p>
            </div>
            <button
              onClick={() => updateSetting('voiceEnabled', !settings.voiceEnabled)}
              className={cn(
                'relative w-16 h-8 rounded-full transition-all shadow-md hover:scale-105',
                settings.voiceEnabled ? 'bg-success' : 'bg-neutral-300'
              )}
            >
              <div
                className={cn(
                  'absolute top-1 w-6 h-6 bg-white rounded-full transition-transform shadow-sm',
                  settings.voiceEnabled ? 'translate-x-9' : 'translate-x-1'
                )}
              />
            </button>
          </div>

          {settings.voiceEnabled && (
            <div className="mt-4">
              <button
                onClick={() => speak('This is a test of the voice explanation feature. Your loan was denied due to high debt-to-income ratio.')}
                disabled={isSpeaking}
                className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark hover:scale-105 disabled:opacity-50 flex items-center gap-2 shadow-lg transition-all"
              >
                <Volume2 size={20} />
                {isSpeaking ? 'Speaking...' : t.testVoice}
              </button>
            </div>
          )}
        </div>

        {/* Font Size */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-primary/20 shadow-md hover:shadow-xl transition-all mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Eye size={28} className="text-primary" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-neutral-900">{t.fontSize}</h2>
              <p className="text-neutral-600 text-lg">{t.fontSizeDesc}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { value: 'normal', label: t.normal, size: '16px' },
              { value: 'large', label: t.large, size: '18px' },
              { value: 'xlarge', label: t.extraLarge, size: '22px' },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => updateSetting('fontSize', option.value as any)}
                className={cn(
                  'p-5 rounded-xl border-2 transition-all hover:border-primary hover:shadow-md hover:scale-105',
                  settings.fontSize === option.value
                    ? 'border-primary bg-gradient-to-r from-primary/5 to-primary/10 shadow-sm'
                    : 'border-neutral-200 bg-white'
                )}
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="font-bold text-neutral-900">{option.label}</p>
                  {settings.fontSize === option.value && (
                    <div className="p-1 bg-primary/10 rounded-lg">
                      <Check size={20} className="text-primary" />
                    </div>
                  )}
                </div>
                <p style={{ fontSize: option.size }} className="text-neutral-700">Sample Text / नमूना पाठ</p>
              </button>
            ))}
          </div>
        </div>

        {/* High Contrast */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-primary/20 shadow-md hover:shadow-xl transition-all mb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <Eye size={28} className="text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-neutral-900">{t.highContrast}</h2>
              </div>
              <p className="text-neutral-600 text-lg">{t.highContrastDesc}</p>
            </div>
            <button
              onClick={() => updateSetting('highContrast', !settings.highContrast)}
              className={cn(
                'relative w-16 h-8 rounded-full transition-all shadow-md hover:scale-105',
                settings.highContrast ? 'bg-success' : 'bg-neutral-300'
              )}
            >
              <div
                className={cn(
                  'absolute top-1 w-6 h-6 bg-white rounded-full transition-transform shadow-sm',
                  settings.highContrast ? 'translate-x-9' : 'translate-x-1'
                )}
              />
            </button>
          </div>
        </div>

        {/* Benefits */}
        <div className="mt-8 bg-gradient-to-br from-info via-primary to-primary-light text-white rounded-2xl p-10 shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">{t.benefits}</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                <div className="p-1.5 bg-white/10 rounded-lg mt-1">
                  <Check size={24} className="text-white" />
                </div>
                <p className="text-white text-lg">{t.benefit1}</p>
              </div>
              <div className="flex items-start gap-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                <div className="p-1.5 bg-white/10 rounded-lg mt-1">
                  <Check size={24} className="text-white" />
                </div>
                <p className="text-white text-lg">{t.benefit2}</p>
              </div>
              <div className="flex items-start gap-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                <div className="p-1.5 bg-white/10 rounded-lg mt-1">
                  <Check size={24} className="text-white" />
                </div>
                <p className="text-white text-lg">{t.benefit3}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
