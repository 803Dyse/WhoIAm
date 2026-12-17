'use client'

import { CSSProperties } from 'react'
import type { Language } from '@/lib/i18n'

export type CurtainPhase = 'idle' | 'mount' | 'closed' | 'open'

const GREET: Record<Language, { word: string; name: string; flag: string }> = {
  en: { word: 'Hello', name: 'English', flag: '🇺🇸' },
  pt: { word: 'Olá', name: 'Português', flag: '🇧🇷' },
  es: { word: 'Hola', name: 'Español', flag: '🇪🇸' },
}

const PANELS = 5
const COLORS = ['#0e0e14', '#0b0b10', '#08080c', '#0b0b10', '#0e0e14']

/** Full-screen curtain shown while switching language: closes, greets in the new language, opens. */
export default function LanguageCurtain({ phase, target }: { phase: CurtainPhase; target: Language | null }) {
  if (phase === 'idle' || !target) return null
  const g = GREET[target]
  const closed = phase === 'closed'
  const panelY = phase === 'mount' ? '-101%' : closed ? '0%' : '101%'

  return (
    <div className="fixed inset-0 z-[250] pointer-events-auto" aria-live="polite" role="status">
      <div className="absolute inset-0 flex">
        {Array.from({ length: PANELS }).map((_, i) => (
          <div
            key={i}
            className="relative h-full flex-1 overflow-hidden"
            style={{
              background: COLORS[i],
              transform: `translateY(${panelY})`,
              transition: phase === 'mount' ? 'none' : `transform 0.75s cubic-bezier(.77,0,.175,1) ${(closed ? i : PANELS - 1 - i) * 0.06}s`,
            }}
          >
            {/* leading edge glow */}
            <span
              className="absolute inset-x-0 h-[2px]"
              style={{ [closed ? 'bottom' : 'top']: 0, background: 'var(--aurora)', opacity: 0.8 } as CSSProperties}
            />
          </div>
        ))}
      </div>

      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center"
        style={{ opacity: closed ? 1 : 0, transition: `opacity 0.4s ease ${closed ? '0.45s' : '0s'}` }}
      >
        <div className="kicker mb-6 flex items-center gap-3">
          <span className="text-xl">{g.flag}</span> {g.name}
        </div>
        <h2 className="font-display font-black tracking-[-0.04em] leading-none text-[26vw] md:text-[16vw] flex overflow-hidden pb-[0.08em] px-[0.12em]">
          {g.word.split('').map((c, i) => (
            <span
              key={target + i}
              className="inline-block aurora-text"
              style={{
                transform: closed ? 'none' : 'translateY(110%) rotate(8deg)',
                transition: `transform 0.9s cubic-bezier(.16,1,.3,1) ${closed ? 0.5 + i * 0.06 : 0}s`,
              }}
            >
              {c}
            </span>
          ))}
        </h2>
        <span className="mt-6 h-px w-24" style={{ background: 'var(--aurora)', transform: closed ? 'scaleX(1)' : 'scaleX(0)', transition: 'transform 0.9s cubic-bezier(.16,1,.3,1) 0.7s' }} />
      </div>
    </div>
  )
}
