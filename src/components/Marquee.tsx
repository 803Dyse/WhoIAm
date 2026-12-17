'use client'

import { ALL_TECHS } from '@/lib/data'

const Row = ({ items, reverse = false, outline = false, speed = 50 }: { items: string[]; reverse?: boolean; outline?: boolean; speed?: number }) => (
  <div className="flex overflow-hidden py-3">
    <div className={`marquee ${reverse ? 'reverse' : ''}`} style={{ ['--speed' as string]: `${speed}s` }}>
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center">
          {items.map((s, i) => (
            <span key={i} className="flex items-center">
              <span className={`font-display font-extrabold uppercase text-4xl md:text-7xl tracking-tight px-6 md:px-10 whitespace-nowrap ${outline ? 'outline-text hover:text-acid' : 'text-white'} transition-colors`}>
                {s}
              </span>
              <svg viewBox="0 0 24 24" className="w-6 h-6 md:w-10 md:h-10 text-acid shrink-0" style={{ animation: 'spin 6s linear infinite' }}>
                <path fill="currentColor" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
              </svg>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
)

export default function Marquee() {
  const techs = ALL_TECHS.map((t) => t.tech)
  const half = Math.ceil(techs.length / 2)
  return (
    <section aria-hidden className="relative z-10 py-16 md:py-24 overflow-hidden">
      <div style={{ transform: 'skewY(calc(var(--velocity, 0) * -4deg)) rotate(-3deg)', transition: 'transform .3s ease-out' }} className="border-y border-white/10 bg-ink/60 backdrop-blur-sm">
        <Row items={techs.slice(0, half)} speed={60} />
        <Row items={techs.slice(half)} reverse outline speed={70} />
      </div>
    </section>
  )
}
