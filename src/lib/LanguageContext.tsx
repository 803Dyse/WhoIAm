'use client'

import React, { createContext, useContext, useState, useEffect, useRef } from 'react'
import LanguageCurtain, { CurtainPhase } from '@/components/LanguageCurtain'
import { Language, getTranslations, Translations } from '@/lib/i18n'
import { extras, Extra } from '@/lib/i18n-extra'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
  x: Extra
  isLoading: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en') // Default to English
  const [t, setT] = useState<Translations>(getTranslations('en'))
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Only run on client side
    if (typeof window !== 'undefined') {
      try {
        const savedLanguage = localStorage.getItem('preferred-language') as Language
        if (savedLanguage && ['en', 'pt', 'es'].includes(savedLanguage)) {
          setLanguage(savedLanguage)
          setT(getTranslations(savedLanguage))
        }
      } catch (error) {
        console.warn('Error reading language preference:', error)
      }
      setIsLoading(false)
    }
  }, [])

  const applyLanguage = (lang: Language) => {
    setLanguage(lang)
    setT(getTranslations(lang))
    if (typeof document !== 'undefined') document.documentElement.lang = lang
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('preferred-language', lang)
      } catch (error) {
        console.warn('Error saving language preference:', error)
      }
    }
  }

  // Curtain transition: close -> greet in the new language -> swap texts -> open
  const [phase, setPhase] = useState<CurtainPhase>('idle')
  const [target, setTarget] = useState<Language | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const busy = useRef(false)

  const updateLanguage = (lang: Language) => {
    if (lang === language || busy.current) return
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) { applyLanguage(lang); return }
    busy.current = true
    timers.current.forEach(clearTimeout)
    setTarget(lang)
    setPhase('mount')
    requestAnimationFrame(() => requestAnimationFrame(() => setPhase('closed')))
    timers.current = [
      setTimeout(() => applyLanguage(lang), 900),
      setTimeout(() => setPhase('open'), 1900),
      setTimeout(() => { setPhase('idle'); setTarget(null); busy.current = false }, 2900),
    ]
  }

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  return (
    <LanguageContext.Provider 
      value={{ 
        language, 
        setLanguage: updateLanguage, 
        t,
        x: extras[language],
        isLoading
      }}
    >
      {children}
      <LanguageCurtain phase={phase} target={target} />
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

// Hook for safe usage during SSR
export function useLanguageSafe() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    // Return default values for SSR
    return {
      language: 'en' as Language,
      setLanguage: () => {},
      t: getTranslations('en'),
      x: extras.en,
      isLoading: true
    }
  }
  return context
}