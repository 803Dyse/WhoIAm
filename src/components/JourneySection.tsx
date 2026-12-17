'use client'

import { useEffect, useRef } from 'react'
import { Network, Sparkles, GraduationCap, Cpu } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'
import { SectionLabel, Split } from './ui/fx'

const icons = [Network, Sparkles, GraduationCap, Cpu]

export default function JourneySection() {
  const { x } = useLanguage()
  const wrap = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const loop = () => {
      const el = wrap.current
      if (el && fill.current) {
        const r = el.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height))
        fill.current.style.transform = `scaleY(${p})`
        el.querySelectorAll<HTMLElement>('[data-step]').forEach((s) => {
          const sr = s.getBoundingClientRect()
          s.classList.toggle('active', sr.top < window.innerHeight * 0.6)
        })
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section id="journey" className="relative z-10 px-5 md:px-10 py-28 md:py-40">
      <div className="max-w-6xl mx-auto">
        <SectionLabel index="02" label={x.sections.journey} />
        <div className="grid md:grid-cols-2 gap-8 mt-8 mb-20 items-end">
          <h2 className="section-title"><Split text={x.journey.title} /></h2>
          <p className="text-white/55 text-lg max-w-md rv" data-reveal>{x.journey.intro}</p>
        </div>

        <div ref={wrap} className="relative">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2" />
          <div ref={fill} className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-1/2 origin-top" style={{ background: 'linear-gradient(var(--acid), var(--volt), var(--plasma))', transform: 'scaleY(0)', boxShadow: '0 0 20px var(--acid)' }} />

          <div className="space-y-16 md:space-y-28">
            {x.journey.steps.map((s, i) => {
              const Icon = icons[i]
              const right = i % 2 === 1
              return (
                <div key={i} data-step className="group relative grid md:grid-cols-2 gap-6 md:gap-20 pl-16 md:pl-0">
                  {/* node */}
                  <div className="absolute left-5 md:left-1/2 top-2 -translate-x-1/2 z-10">
                    <div className="relative grid place-items-center w-11 h-11 rounded-full border border-white/15 bg-ink transition-all duration-700 group-[.active]:border-acid group-[.active]:shadow-[0_0_40px_rgba(200,255,46,.6)]">
                      <Icon className="w-4 h-4 text-white/40 transition-colors duration-500 group-[.active]:text-acid" />
                    </div>
                  </div>
                  <div className={`${right ? 'md:col-start-2' : 'md:text-right'} rv`} data-reveal>
                    <span className="font-mono text-xs uppercase tracking-[0.3em] text-acid">{s.tag}</span>
                    <h3 className="font-display text-2xl md:text-4xl font-extrabold mt-3 mb-4 transition-colors duration-500 text-white/40 group-[.active]:text-white">{s.title}</h3>
                    <p className={`text-white/55 leading-relaxed max-w-md ${right ? '' : 'md:ml-auto'}`}>{s.desc}</p>
                  </div>
                  <div className={`hidden md:flex items-start ${right ? 'md:col-start-1 md:row-start-1 justify-end' : ''}`}>
                    <span className="font-display font-black text-[9rem] leading-none outline-text opacity-30 group-[.active]:opacity-80 transition-opacity duration-700">0{i + 1}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
