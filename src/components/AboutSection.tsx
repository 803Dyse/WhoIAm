'use client'

import { MapPin, Heart, GraduationCap, Star } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'
import { ScrubText, SectionLabel, Split, Tilt, spot } from './ui/fx'

const greetings = [
  { word: 'Olá', lang: 'Português', flag: '🇧🇷' },
  { word: 'Hello', lang: 'English', flag: '🇺🇸' },
  { word: 'Hola', lang: 'Español', flag: '🇪🇸' },
  { word: 'Ola', lang: 'Galego', flag: '🌊' },
]

const AboutSection = () => {
  const { t, x } = useLanguage()

  const personalInfo = [
    { icon: <MapPin className="w-5 h-5" />, text: t.about.location },
    { icon: <Heart className="w-5 h-5" />, text: t.about.interests },
    { icon: <GraduationCap className="w-5 h-5" />, text: t.about.graduated },
    { icon: <Star className="w-5 h-5" />, text: t.about.passion },
  ]

  return (
    <section id="about" className="relative z-10 px-5 md:px-10 py-28 md:py-40">
      <div className="max-w-7xl mx-auto">
        <SectionLabel index="01" label={x.sections.about} />
        <h2 className="section-title mt-8 mb-16 max-w-5xl">
          <Split text={t.about.title} />
          <span className="aurora-text">.</span>
        </h2>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7 space-y-10">
            <ScrubText text={t.about.description1} className="font-display text-2xl md:text-[2.1rem] leading-[1.25] font-light text-white" />
            <div className="grid md:grid-cols-2 gap-8 text-white/60 leading-relaxed">
              <p className="rv" data-reveal>{t.about.description2}</p>
              <p className="rv" data-reveal style={{ ['--d' as string]: 0.15 }}>{t.about.description3}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {personalInfo.map((info, i) => (
                <div
                  key={i}
                  onPointerMove={spot}
                  className="spotlight rv glass rounded-2xl p-4 flex items-center gap-4 group"
                  data-reveal
                  style={{ ['--d' as string]: i * 0.08 }}
                >
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-white/5 text-acid group-hover:bg-acid group-hover:text-ink transition-colors duration-300">{info.icon}</span>
                  <span className="text-white/85 text-sm">{info.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Polyglot card with a rotating 3D language cube */}
          <div className="lg:col-span-5 rv" data-reveal>
            <Tilt className="conic-border rounded-[28px]" max={12}>
              <div className="relative rounded-[28px] bg-ink-900/80 backdrop-blur-xl p-8 md:p-10 overflow-hidden min-h-[460px] flex flex-col justify-between">
                <div className="absolute inset-0 opacity-40" style={{ background: 'radial-gradient(circle at var(--gx,50%) var(--gy,30%), rgba(138,92,255,.35), transparent 55%)' }} />
                <div className="relative flex items-center justify-between">
                  <span className="kicker">{t.about.polyglot}</span>
                  <span className="grid place-items-center w-12 h-12 rounded-full font-display font-black text-sm text-ink" style={{ background: 'var(--aurora)' }}>AM</span>
                </div>

                <div className="relative mx-auto my-10 w-48 h-28 [perspective:900px]" style={{ transform: 'translateZ(60px)' }}>
                  <div className="cube relative w-full h-full">
                    {greetings.map((g, i) => (
                      <div
                        key={g.word}
                        className="cube-face grid place-items-center rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur"
                        style={{ transform: `rotateY(${i * 90}deg) translateZ(96px)` }}
                      >
                        <div className="text-center">
                          <div className="font-display font-black text-5xl aurora-text">{g.word}</div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50 mt-2">{g.flag} {g.lang}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative space-y-4" style={{ transform: 'translateZ(40px)' }}>
                  <h3 className="font-display text-3xl font-extrabold">{t.about.polyglot}</h3>
                  <p className="text-white/70">{t.about.languages}</p>
                  <div className="text-sm text-white/50">{t.about.nationality}</div>
                  <div className="flex h-1.5 rounded-full overflow-hidden">
                    <span className="flex-1 bg-gradient-to-r from-[#c60b1e] to-[#ffc400]" />
                    <span className="flex-1 bg-gradient-to-r from-[#009c3b] to-[#ffdf00]" />
                  </div>
                </div>
              </div>
            </Tilt>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
