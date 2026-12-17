'use client'

import { Layout, Server, Database, Bot, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'
import { SectionLabel, Split, Tilt } from './ui/fx'

const icons = [Layout, Server, Database, Bot]
const glows = ['#c8ff2e', '#22e1ff', '#8a5cff', '#ff5c8a']

export default function ServicesSection() {
  const { x } = useLanguage()
  return (
    <section id="services" className="relative z-10 px-5 md:px-10 py-28 md:py-40">
      <div className="max-w-7xl mx-auto">
        <SectionLabel index="04" label={x.sections.services} />
        <div className="grid md:grid-cols-2 gap-8 mt-8 mb-16 items-end">
          <h2 className="section-title"><Split text={x.services.title} /></h2>
          <p className="text-white/55 text-lg max-w-md md:ml-auto rv" data-reveal>{x.services.intro}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 [perspective:1400px]">
          {x.services.items.map((s, i) => {
            const Icon = icons[i]
            return (
              <div key={i} className="rv" data-reveal style={{ ['--d' as string]: i * 0.1 }}>
                <Tilt className="group relative h-full rounded-3xl glass overflow-hidden" max={14}>
                  <div
                    className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ background: `radial-gradient(400px circle at var(--gx,50%) var(--gy,0%), ${glows[i]}33, transparent 60%)` }}
                  />
                  <div className="relative p-7 h-full flex flex-col min-h-[360px]" style={{ transform: 'translateZ(50px)' }}>
                    <div className="flex items-start justify-between">
                      <span className="grid place-items-center w-14 h-14 rounded-2xl border border-white/10" style={{ color: glows[i] }}>
                        <Icon className="w-6 h-6" />
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-white group-hover:rotate-45 transition-all duration-500" />
                    </div>
                    <div className="mt-auto">
                      <span className="font-mono text-xs text-white/30">0{i + 1}</span>
                      <h3 className="font-display text-2xl font-extrabold mt-2 mb-3">{s.title}</h3>
                      <p className="text-white/55 text-sm leading-relaxed mb-5">{s.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {s.tags.map((tg) => <span key={tg} className="chip">{tg}</span>)}
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-700" style={{ background: glows[i] }} />
                </Tilt>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
