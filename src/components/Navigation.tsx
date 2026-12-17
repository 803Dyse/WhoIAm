'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/lib/LanguageContext'
import LanguageSelector from './LanguageSelector'
import { EMAIL } from '@/lib/data'

interface NavigationProps {
  activeSection: string
  scrollToSection: (sectionId: string) => void
}

const Navigation = ({ activeSection, scrollToSection }: NavigationProps) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const { t, x } = useLanguage()
  const listRef = useRef<HTMLDivElement>(null)
  const [pill, setPill] = useState({ left: 0, width: 0, opacity: 0 })

  const navItems = [
    { id: 'hero', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'projects', label: t.nav.projects },
    { id: 'education', label: t.nav.education },
    { id: 'contact', label: t.nav.contact },
  ]

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setIsScrolled(y > 50)
      setHidden(y > last && y > 600)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const btn = list.querySelector<HTMLButtonElement>(`[data-id="${activeSection}"]`)
    if (btn) setPill({ left: btn.offsetLeft, width: btn.offsetWidth, opacity: 1 })
  }, [activeSection, t])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-[110] transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${hidden && !open ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div className={`mx-auto mt-4 flex items-center justify-between gap-4 px-4 md:px-6 transition-all duration-700 ${isScrolled ? 'max-w-5xl' : 'max-w-7xl'}`}>
          <button onClick={() => go('hero')} className="group relative flex items-center gap-3" aria-label="Alex Martins">
            <span className="relative grid place-items-center w-11 h-11 rounded-full glass overflow-hidden">
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'var(--aurora)' }} />
              <span className="relative font-display font-black text-sm group-hover:text-ink transition-colors">AM</span>
            </span>
          </button>

          <div ref={listRef} className={`hidden md:flex relative items-center rounded-full p-1.5 transition-all duration-700 ${isScrolled ? 'glass bg-ink/60' : 'border border-transparent'}`}>
            <span
              className="absolute top-1.5 bottom-1.5 rounded-full bg-white/[0.08] border border-white/10 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
              style={{ left: pill.left, width: pill.width, opacity: pill.opacity }}
            />
            {navItems.map((item) => (
              <button
                key={item.id}
                data-id={item.id}
                onClick={() => go(item.id)}
                className={`relative px-4 py-2 text-[13px] font-medium rounded-full transition-colors duration-300 ${activeSection === item.id ? 'text-white' : 'text-white/55 hover:text-white'}`}
              >
                {activeSection === item.id && <span className="absolute left-2 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-acid" />}
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <LanguageSelector />
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden relative w-11 h-11 rounded-full glass grid place-items-center"
              aria-label="Toggle Menu"
            >
              <span className={`absolute h-px w-5 bg-white transition-all duration-500 ${open ? 'rotate-45' : '-translate-y-1'}`} />
              <span className={`absolute h-px w-5 bg-white transition-all duration-500 ${open ? '-rotate-45' : 'translate-y-1'}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        className={`md:hidden fixed inset-0 z-[105] bg-ink/95 backdrop-blur-xl transition-[clip-path] duration-[900ms] ease-[cubic-bezier(.77,0,.175,1)] ${open ? '[clip-path:circle(150%_at_90%_5%)]' : '[clip-path:circle(0%_at_90%_5%)] pointer-events-none'}`}
      >
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="relative h-full flex flex-col justify-center px-8 gap-2">
          {navItems.map((item, i) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className="group flex items-baseline gap-4 text-left overflow-hidden"
            >
              <span className="font-mono text-xs text-acid">0{i + 1}</span>
              <span
                className={`font-display font-extrabold text-5xl tracking-tight transition-all duration-700 ${activeSection === item.id ? 'aurora-text' : 'text-white'}`}
                style={{ transform: open ? 'none' : 'translateY(110%)', transitionDelay: `${0.2 + i * 0.06}s` }}
              >
                {item.label}
              </span>
            </button>
          ))}
          <a href={`mailto:${EMAIL}`} className="mt-10 font-mono text-sm text-white/60">{EMAIL}</a>
          <span className="kicker">{x.hero.available}</span>
        </div>
      </div>
    </>
  )
}

export default Navigation
