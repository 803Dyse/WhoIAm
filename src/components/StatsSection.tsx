'use client'

import { useLanguage } from '@/lib/LanguageContext'
import { ALL_TECHS, PUBLIC_REPOS } from '@/lib/data'
import { CountUp, spot } from './ui/fx'

export default function StatsSection() {
  const { x } = useLanguage()
  const stats = [
    { value: <CountUp to={4} />, label: x.stats.languages },
    { value: <CountUp to={ALL_TECHS.length} suffix="+" />, label: x.stats.technologies },
    { value: <CountUp to={PUBLIC_REPOS} suffix="+" />, label: x.stats.repos },
    { value: <CountUp to={2024} duration={2.6} />, label: x.stats.graduated },
    { value: <span>∞</span>, label: x.stats.curiosity },
  ]
  return (
    <section aria-label={x.sections.stats} className="relative z-10 px-5 md:px-10 pb-10">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 border-y border-white/10">
        {stats.map((s, i) => (
          <div
            key={i}
            onPointerMove={spot}
            className={`spotlight group relative py-10 md:py-14 px-4 md:px-6 rv ${i !== 0 ? 'md:border-l border-white/10' : ''} ${i % 2 ? 'border-l md:border-l' : ''} ${i === 4 ? 'col-span-2 md:col-span-1 border-t md:border-t-0' : ''} ${i > 1 && i < 4 ? 'border-t md:border-t-0' : ''}`}
            data-reveal
            style={{ ['--d' as string]: i * 0.08 }}
          >
            <div className="font-display font-black text-5xl md:text-6xl tracking-tighter tabular-nums text-white group-hover:aurora-text">{s.value}</div>
            <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
