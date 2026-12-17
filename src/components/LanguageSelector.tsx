'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/LanguageContext'
import { Language } from '@/lib/i18n'

const languages: { code: Language; name: string; flag: string; country: string }[] = [
  { code: 'en', name: 'English', flag: '🇺🇸', country: 'United States' },
  { code: 'pt', name: 'Português', flag: '🇧🇷', country: 'Brasil' },
  { code: 'es', name: 'Español', flag: '🇪🇸', country: 'España' },
]

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      {/* Compact segmented switch */}
      <div className="hidden sm:flex items-center rounded-full border border-white/10 bg-white/[0.03] p-1 font-mono text-[11px]" role="group" aria-label="Select Language">
        {languages.map((l) => (
          <button
            key={l.code}
            onClick={() => setLanguage(l.code)}
            title={`${l.name} · ${l.country}`}
            className={`relative px-2.5 py-1.5 rounded-full uppercase tracking-wider transition-colors duration-300 ${language === l.code ? 'bg-acid text-ink' : 'text-white/60 hover:text-white'}`}
          >
            {l.code}
          </button>
        ))}
      </div>

      {/* Mobile dropdown */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="sm:hidden flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm"
        aria-label="Select Language"
      >
        <span>{languages.find((l) => l.code === language)?.flag}</span>
        <span className="font-mono text-xs uppercase">{language}</span>
      </button>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-3 w-52 rounded-2xl glass bg-ink/90 overflow-hidden z-50">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => { setLanguage(l.code); setIsOpen(false) }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${language === l.code ? 'bg-acid/10 text-acid' : 'text-white/80 hover:bg-white/5'}`}
              >
                <span className="text-lg">{l.flag}</span>
                <span className="flex-1">
                  <span className="block text-sm font-medium">{l.name}</span>
                  <span className="block text-[11px] text-white/40">{l.country}</span>
                </span>
                {language === l.code && <span className="w-2 h-2 rounded-full bg-acid" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default LanguageSelector
