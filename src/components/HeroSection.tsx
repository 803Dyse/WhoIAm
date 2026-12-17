'use client'

import Image from 'next/image'
import { CSSProperties, useEffect, useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'
import { Magnetic, Scramble, useMadridTime } from './ui/fx'
import { EMAIL, GITHUB } from '@/lib/data'

interface HeroSectionProps {
  scrollToSection: (sectionId: string) => void
}

function Letters({ word, offset = 0, className = '' }: { word: string; offset?: number; className?: string }) {
  return (
    <span className={`inline-flex overflow-hidden [perspective:800px] ${className}`} aria-hidden>
      {word.split('').map((c, i) => (
        <span key={i} className="hero-letter" style={{ '--i': i + offset } as CSSProperties}>
          <span className="wave-letter">{c}</span>
        </span>
      ))}
    </span>
  )
}

const HeroSection = ({ scrollToSection }: HeroSectionProps) => {
  const { t, x } = useLanguage()
  const time = useMadridTime()
  const [role, setRole] = useState(0)
  const [first, ...rest] = t.hero.title.split(' ')
  const last = rest.join(' ')

  useEffect(() => {
    const id = setInterval(() => setRole((r) => (r + 1) % x.hero.roles.length), 3200)
    return () => clearInterval(id)
  }, [x.hero.roles.length])

  return (
    <section id="hero" className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden px-5 md:px-10 pt-28 pb-8">
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />

      {/* HUD corners */}
      <div className="hidden md:block absolute top-28 left-10 font-mono text-[10px] leading-5 text-white/40 hero-fade" style={{ '--d': 0.4 } as CSSProperties}>
        <div>LAT 42.88°N</div>
        <div>LON 08.54°W</div>
        <div className="text-acid">{x.hero.based} {t.about.location}</div>
      </div>
      <div className="hidden md:block absolute top-28 right-10 text-right font-mono text-[10px] leading-5 text-white/40 hero-fade" style={{ '--d': 0.5 } as CSSProperties}>
        <div>{x.hero.localTime}</div>
        <div className="text-white text-sm tabular-nums">{time}</div>
        <div>CET · UTC+1</div>
      </div>

      {/* Top row: availability + profile */}
      <div className="relative z-10 flex flex-col items-center gap-6 pt-4 md:pt-10">
        <div className="hero-fade relative" style={{ '--d': 0.1 } as CSSProperties}>
          <div className="relative w-28 h-28 md:w-32 md:h-32">
            <svg className="absolute -inset-4 orbit" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" fill="none" stroke="url(#hg)" strokeWidth="0.6" strokeDasharray="2 6" />
              <circle cx="50" cy="2" r="1.6" fill="#c8ff2e" />
              <defs>
                <linearGradient id="hg"><stop offset="0" stopColor="#c8ff2e" /><stop offset="1" stopColor="#8a5cff" /></linearGradient>
              </defs>
            </svg>
            <svg className="absolute -inset-8 orbit-rev opacity-60" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="49" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="0.3" strokeDasharray="30 10 4 10" />
              <circle cx="98" cy="50" r="1.2" fill="#22e1ff" />
            </svg>
            <div className="absolute -inset-6 rounded-full opacity-50 blur-2xl" style={{ background: 'radial-gradient(circle, #c8ff2e 0%, transparent 65%)' }} />
            <div className="absolute inset-0 rounded-full overflow-hidden ring-1 ring-white/20">
              <Image src="/images/profile/ProfileIcon.jpg" alt="Profile" fill sizes="128px" priority className="object-cover scale-110 hover:scale-125 transition-transform duration-700" />
            </div>
          </div>
        </div>

        <div className="hero-fade flex items-center gap-3 rounded-full glass px-4 py-2" style={{ '--d': 0.2 } as CSSProperties}>
          <span className="pulse-dot w-2 h-2 rounded-full bg-acid" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">{x.hero.available}</span>
        </div>
      </div>

      {/* Giant name */}
      <div className="relative z-10 text-center select-none">
        <h1 className="font-display font-black uppercase leading-[0.82] tracking-[-0.04em]" aria-label={t.hero.title}>
          <span className="block text-[19vw] md:text-[14.5vw]">
            <Letters word={first} />
          </span>
          <span className="block text-[13.5vw] md:text-[10.5vw] -mt-[1vw]">
            <span className="outline-text"><Letters word={last} offset={first.length} /></span>
          </span>
        </h1>
        <div className="hero-fade mt-6 flex flex-col items-center gap-2" style={{ '--d': 0.35 } as CSSProperties}>
          <h2 className="font-display text-lg md:text-2xl font-light text-white">{t.hero.subtitle}</h2>
          <div className="font-mono text-xs md:text-sm text-acid h-5">
            <span className="text-white/30">&gt; </span>
            <Scramble text={x.hero.roles[role]} />
            <span className="inline-block w-2 h-4 bg-acid ml-1 align-middle" style={{ animation: 'blink 1s steps(1) infinite' }} />
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="relative z-10 grid md:grid-cols-3 items-end gap-8">
        <p className="hero-fade text-white/60 text-base md:text-lg max-w-sm text-center md:text-left mx-auto md:mx-0" style={{ '--d': 0.5 } as CSSProperties}>
          {t.hero.description}
        </p>

        <button
          onClick={() => scrollToSection('about')}
          className="hero-fade hidden md:flex flex-col items-center gap-3 mx-auto group"
          style={{ '--d': 0.6 } as CSSProperties}
          aria-label={x.hero.scroll}
        >
          <span className="kicker group-hover:text-acid transition-colors">{x.hero.scroll}</span>
          <span className="relative h-14 w-px bg-white/10 overflow-hidden">
            <span className="absolute inset-0 bg-acid" style={{ animation: 'scroll-line 2.2s cubic-bezier(.77,0,.175,1) infinite' }} />
          </span>
        </button>

        <div className="hero-fade flex flex-wrap justify-center md:justify-end gap-3" style={{ '--d': 0.7 } as CSSProperties}>
          <Magnetic>
            <a href={`mailto:${EMAIL}`} className="btn-primary">
              <span>{t.hero.contactButton}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Github className="w-4 h-4" />
              <span>{t.hero.githubButton}</span>
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
