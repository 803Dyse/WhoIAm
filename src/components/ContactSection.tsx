'use client'

import { CSSProperties, useState } from 'react'
import { Mail, Github, Linkedin, MapPin, Send, MessageCircle, Copy, Check, ArrowUpRight, Clock } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'
import { EMAIL, GITHUB, LINKEDIN } from '@/lib/data'
import { Magnetic, SectionLabel, Tilt, spot, useMadridTime } from './ui/fx'

const ContactSection = () => {
  const { t, x } = useLanguage()
  const time = useMadridTime()
  const [copied, setCopied] = useState(false)

  const contactInfo = [
    { icon: <Mail className="w-5 h-5" />, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, color: '#c8ff2e' },
    { icon: <Github className="w-5 h-5" />, label: 'GitHub', value: '803Dyse', href: GITHUB, color: '#22e1ff' },
    { icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn', value: 'alejandro-martins', href: LINKEDIN, color: '#8a5cff' },
  ]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" className="relative z-10 px-5 md:px-10 pt-28 md:pt-40 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <SectionLabel index="08" label={x.sections.contact} />

        <h2 className="mt-10 font-display font-black uppercase tracking-[-0.04em] leading-[0.88] text-[14vw] md:text-[10vw] select-none flex flex-wrap gap-x-[0.25em]" aria-label={t.contact.title}>
          {t.contact.title.split(' ').map((word, wi, arr) => {
            const offset = arr.slice(0, wi).join(' ').length + (wi ? 1 : 0)
            return (
              <span key={wi} className="whitespace-nowrap">
                {word.split('').map((c, i) => (
                  <span key={i} className="rv inline-block" data-reveal style={{ '--d': (offset + i) * 0.03 } as CSSProperties}>
                    <span className={`wave-letter ${c === '?' ? 'aurora-text' : ''}`}>{c}</span>
                  </span>
                ))}
              </span>
            )
          })}
        </h2>

        <div className="grid lg:grid-cols-12 gap-10 mt-16">
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center gap-3 rv" data-reveal>
              <MessageCircle className="w-6 h-6 text-acid" />
              <h3 className="font-display text-2xl font-bold">{t.contact.subtitle}</h3>
            </div>
            <p className="text-white/70 text-xl leading-relaxed rv" data-reveal>{t.contact.description}</p>
            <div className="flex flex-wrap gap-6 text-white/55 rv" data-reveal>
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-acid" /> {t.contact.location}</span>
              <span className="flex items-center gap-2 font-mono text-sm"><Clock className="w-4 h-4 text-acid" /> {x.contact.localTime}: <span className="text-white tabular-nums">{time}</span></span>
            </div>

            {/* big email */}
            <div className="rv" data-reveal>
              <a href={`mailto:${EMAIL}`} className="group inline-block font-display font-extrabold text-[1.35rem] sm:text-3xl xl:text-4xl whitespace-nowrap">
                <span className="relative">
                  {EMAIL}
                  <span className="absolute left-0 -bottom-2 h-[3px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700" style={{ background: 'var(--aurora)' }} />
                </span>
              </a>
              <button onClick={copy} className="mt-5 chip !px-4 !py-2 !text-xs gap-2">
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? x.contact.copied : x.contact.copy}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid gap-4">
            {contactInfo.map((c, i) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                onPointerMove={spot}
                className="spotlight group glass rounded-3xl p-6 flex items-center gap-5 rv"
                data-reveal
                style={{ '--d': i * 0.1 } as CSSProperties}
              >
                <span className="grid place-items-center w-14 h-14 rounded-2xl border border-white/10 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6" style={{ color: c.color }}>{c.icon}</span>
                <span className="flex-1 min-w-0">
                  <span className="block kicker">{c.label}</span>
                  <span className="block font-display text-lg md:text-xl font-bold truncate mt-1">{c.value}</span>
                </span>
                <ArrowUpRight className="w-6 h-6 text-white/30 group-hover:text-white group-hover:rotate-45 transition-all duration-500" />
              </a>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 rv" data-reveal>
          <Tilt className="conic-border rounded-[36px]" max={4}>
            <div className="relative rounded-[36px] overflow-hidden bg-ink-900/80 backdrop-blur-xl px-8 py-14 md:p-20 text-center">
              <div className="absolute inset-0 opacity-50" style={{ background: 'radial-gradient(600px circle at var(--gx,50%) var(--gy,50%), rgba(200,255,46,.18), transparent 50%)' }} />
              <div className="absolute inset-0 grid-bg opacity-40" />
              <h3 className="relative font-display font-black text-4xl md:text-6xl tracking-tight aurora-text">{t.contact.readyToStart}</h3>
              <p className="relative mt-5 text-white/65 text-lg">{t.contact.readyDescription}</p>
              <div className="relative mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <Magnetic>
                  <a href={`mailto:${EMAIL}`} className="btn-primary !px-9 !py-5">
                    <Send className="w-5 h-5" />
                    <span>{t.contact.sendEmail}</span>
                  </a>
                </Magnetic>
                <Magnetic>
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-9 !py-5">
                    <Linkedin className="w-5 h-5" />
                    <span>{t.contact.connectLinkedIn}</span>
                  </a>
                </Magnetic>
              </div>
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
