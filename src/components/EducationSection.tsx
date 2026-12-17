'use client'

import { GraduationCap, Award, BookOpen, Zap } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'
import { ScrubText, SectionLabel, Split, Tilt } from './ui/fx'

const EducationSection = () => {
  const { t, x } = useLanguage()

  const education = [
    { icon: GraduationCap, color: '#22e1ff', ...t.education.graduation },
    { icon: Zap, color: '#c8ff2e', ...t.education.currentStudies },
    { icon: BookOpen, color: '#8a5cff', ...t.education.continuousLearning },
  ]

  return (
    <section id="education" className="relative z-10 px-5 md:px-10 py-28 md:py-40">
      <div className="max-w-7xl mx-auto">
        <SectionLabel index="07" label={x.sections.education} />
        <h2 className="section-title mt-8 mb-16 max-w-4xl"><Split text={t.education.title} /></h2>

        <div className="grid md:grid-cols-3 gap-5 [perspective:1400px]">
          {education.map((item, i) => {
            const Icon = item.icon
            return (
              <div key={i} className="rv" data-reveal style={{ ['--d' as string]: i * 0.12 }}>
                <Tilt className="conic-border h-full rounded-[28px]" max={10}>
                  <div className="relative h-full rounded-[28px] bg-ink-900/85 backdrop-blur-xl p-8 overflow-hidden min-h-[380px] flex flex-col">
                    <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-25" style={{ background: item.color }} />
                    <div className="relative flex items-center justify-between" style={{ transform: 'translateZ(40px)' }}>
                      <span className="grid place-items-center w-16 h-16 rounded-2xl border border-white/10 bg-white/[0.03]" style={{ color: item.color }}>
                        <Icon className="w-8 h-8" />
                      </span>
                      <span className="font-display font-black text-6xl outline-text">0{i + 1}</span>
                    </div>
                    <div className="relative mt-auto" style={{ transform: 'translateZ(30px)' }}>
                      <p className="font-mono text-xs uppercase tracking-[0.25em] mb-3" style={{ color: item.color }}>{item.subtitle}</p>
                      <h3 className="font-display text-2xl font-extrabold mb-4 leading-tight">{item.title}</h3>
                      <p className="text-white/60 leading-relaxed text-sm">{item.description}</p>
                    </div>
                  </div>
                </Tilt>
              </div>
            )
          })}
        </div>

        {/* Philosophy */}
        <div className="relative mt-28 md:mt-40 text-center">
          <div className="flex items-center justify-center gap-3 mb-10 rv" data-reveal>
            <Award className="w-6 h-6 text-acid" />
            <h3 className="kicker !text-sm">{t.education.philosophy.title}</h3>
          </div>
          <div className="relative max-w-5xl mx-auto">
            <span aria-hidden className="absolute -top-16 left-0 md:-left-6 font-display font-black text-[12rem] leading-none aurora-text opacity-60 select-none">“</span>
            <blockquote className="relative font-display font-extrabold text-3xl md:text-6xl leading-[1.1] tracking-tight">
              <Split text={t.education.philosophy.quote} />
            </blockquote>
          </div>
          <ScrubText text={t.education.philosophy.description} className="mt-12 max-w-3xl mx-auto text-lg md:text-xl text-white leading-relaxed" />
        </div>
      </div>
    </section>
  )
}

export default EducationSection
