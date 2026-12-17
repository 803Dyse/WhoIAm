'use client'

import { Heart, Code, Coffee, ArrowUp } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'
import { EMAIL, GITHUB, LINKEDIN } from '@/lib/data'
import { Magnetic, scrollToId } from './ui/fx'

const Footer = () => {
  const { t, x } = useLanguage()
  const currentYear = new Date().getFullYear()

  const links = [
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'projects', label: t.nav.projects },
    { id: 'contact', label: t.nav.contact },
  ]

  return (
    <footer className="relative z-10 border-t border-white/10 bg-ink/80 backdrop-blur-xl overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-10 pt-20">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-6">
            <div className="inline-grid place-items-center w-16 h-16 rounded-2xl font-display font-black text-xl text-ink mb-6" style={{ background: 'var(--aurora)' }}>AM</div>
            <p className="text-white/60 max-w-md leading-relaxed">{t.footer.description}</p>
          </div>
          <div className="md:col-span-3">
            <div className="kicker mb-5">{x.footer.sitemap}</div>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => { e.preventDefault(); scrollToId(l.id) }}
                    className="group inline-flex items-center gap-2 text-white/75 hover:text-acid transition-colors"
                  >
                    <span className="w-0 h-px bg-acid group-hover:w-4 transition-all duration-500" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <div className="kicker mb-5">{x.footer.social}</div>
            <div className="flex gap-3">
              {[
                { href: GITHUB, label: 'GitHub', path: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' },
                { href: LINKEDIN, label: 'LinkedIn', path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
              ].map((s) => (
                <Magnetic key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid place-items-center w-12 h-12 rounded-full border border-white/10 text-white/70 hover:bg-acid hover:text-ink hover:border-acid transition-all duration-300">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d={s.path} /></svg>
                  </a>
                </Magnetic>
              ))}
              <Magnetic>
                <a href={`mailto:${EMAIL}`} aria-label="Email" className="grid place-items-center w-12 h-12 rounded-full border border-white/10 text-white/70 hover:bg-acid hover:text-ink hover:border-acid transition-all duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </a>
              </Magnetic>
            </div>
            <button onClick={() => scrollToId('hero')} className="mt-8 group inline-flex items-center gap-3 text-sm text-white/60 hover:text-white">
              <span className="grid place-items-center w-10 h-10 rounded-full border border-white/10 group-hover:border-acid group-hover:-translate-y-1 transition-all duration-500">
                <ArrowUp className="w-4 h-4" />
              </span>
              {x.footer.backToTop}
            </button>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="relative mt-20 select-none" aria-hidden>
          <div className="font-display font-black uppercase leading-[0.8] tracking-[-0.05em] text-[15.5vw] md:text-[13vw] text-center whitespace-nowrap outline-text hover:[-webkit-text-stroke:1px_rgba(200,255,46,.9)] transition-all duration-700">
            Alex Martins
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
        </div>

        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-white/50 text-sm">
          <span>© {currentYear} Alex Martins · {x.footer.rights}</span>
          <span className="flex items-center">
            {t.footer.madeWith} <Heart className="w-4 h-4 mx-1 text-ember" /> e <Code className="w-4 h-4 mx-1 text-volt" />
            <span className="mx-2">•</span>
            {t.footer.poweredBy} <Coffee className="w-4 h-4 ml-1 text-acid" />
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
