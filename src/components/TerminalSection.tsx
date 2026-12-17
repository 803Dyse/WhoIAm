'use client'

import { useEffect, useRef, useState, KeyboardEvent, ReactNode } from 'react'
import { useLanguage } from '@/lib/LanguageContext'
import { EMAIL, GITHUB, LINKEDIN, PROJECTS, SKILLS } from '@/lib/data'
import { SectionLabel, Split } from './ui/fx'

type Line = { kind: 'in' | 'out'; node: ReactNode }

export default function TerminalSection() {
  const { t, x, language } = useLanguage()
  const [lines, setLines] = useState<Line[]>([])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [hIdx, setHIdx] = useState(-1)
  const out = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const booted = useRef(false)

  const commands = Object.keys(x.terminal.help)

  const run = (raw: string): ReactNode | null => {
    const cmd = raw.trim().toLowerCase()
    const [c, ...args] = cmd.split(/\s+/)
    switch (c) {
      case '':
        return null
      case 'help':
        return (
          <div className="grid grid-cols-[110px_1fr] gap-x-4">
            {commands.map((k) => (
              <div key={k} className="contents">
                <span className="text-acid">{k}</span>
                <span className="text-white/50">{x.terminal.help[k]}</span>
              </div>
            ))}
          </div>
        )
      case 'about':
      case 'whoami':
        return (
          <div className="space-y-2">
            <div><span className="text-volt">{t.hero.title}</span> · {t.hero.subtitle}</div>
            <div className="text-white/60">{t.about.description1}</div>
            <div className="text-white/40">📍 {t.about.location} · {t.about.nationality}</div>
          </div>
        )
      case 'skills':
      case 'stack':
        return (
          <div className="space-y-1">
            {SKILLS.map((s) => (
              <div key={s.key}><span className="text-plasma">{t.skills.categories[s.key].padEnd(16, ' ')}</span> <span className="text-white/60">{s.techs.join(' · ')}</span></div>
            ))}
          </div>
        )
      case 'projects':
      case 'ls':
        return (
          <div className="space-y-1">
            {PROJECTS.map((p) => (
              <div key={p.key}>
                <span className="text-acid">drwxr-xr-x</span> <a className="underline decoration-white/20 hover:text-acid" href={p.github} target="_blank" rel="noopener noreferrer">{p.title}/</a>{' '}
                <span className="text-white/40">[{p.tech.slice(0, 3).join(', ')}]</span>
              </div>
            ))}
          </div>
        )
      case 'education':
        return (
          <div className="space-y-1">
            <div>🎓 {t.education.graduation.title} <span className="text-white/40">({t.education.graduation.subtitle})</span></div>
            <div>⚡ {t.education.currentStudies.title}: <span className="text-white/60">{t.education.currentStudies.subtitle}</span></div>
            <div>📚 {t.education.continuousLearning.title}: <span className="text-white/60">{t.education.continuousLearning.subtitle}</span></div>
            <div className="text-acid">{t.education.philosophy.quote}</div>
          </div>
        )
      case 'languages':
        return <div>{t.about.languages} <span className="text-white/40">· {t.about.nationality}</span></div>
      case 'contact':
        return (
          <div className="space-y-1">
            <div>✉️ <a className="text-acid hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
            <div className="text-white/50">{t.contact.location}</div>
          </div>
        )
      case 'social':
        return (
          <div className="space-y-1">
            <div>GitHub   → <a className="text-volt hover:underline" href={GITHUB} target="_blank" rel="noopener noreferrer">{GITHUB}</a></div>
            <div>LinkedIn → <a className="text-volt hover:underline" href={LINKEDIN} target="_blank" rel="noopener noreferrer">{LINKEDIN}</a></div>
          </div>
        )
      case 'hire':
        setTimeout(() => { window.location.href = `mailto:${EMAIL}` }, 900)
        return <span className="text-acid">{x.terminal.hire}</span>
      case 'date':
        return new Date().toLocaleString(language === 'en' ? 'en-GB' : language === 'pt' ? 'pt-BR' : 'es-ES', { timeZone: 'Europe/Madrid', dateStyle: 'full', timeStyle: 'medium' })
      case 'echo':
        return args.join(' ')
      case 'sudo':
        return <span className="text-ember">{x.terminal.sudo}</span>
      case 'clear':
        setLines([])
        return null
      default:
        return (
          <span>
            <span className="text-ember">{c}</span>: {x.terminal.notFound} <span className="text-acid">help</span>
          </span>
        )
    }
  }

  const submit = (cmd: string) => {
    const res = run(cmd)
    if (cmd.trim().toLowerCase() === 'clear') return
    setLines((l) => [...l, { kind: 'in', node: cmd }, ...(res ? [{ kind: 'out' as const, node: res }] : [])])
    if (cmd.trim()) setHistory((h) => [cmd, ...h].slice(0, 30))
    setHIdx(-1)
  }

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') { submit(value); setValue('') }
    else if (e.key === 'ArrowUp') { e.preventDefault(); const n = Math.min(history.length - 1, hIdx + 1); if (history[n]) { setHIdx(n); setValue(history[n]) } }
    else if (e.key === 'ArrowDown') { e.preventDefault(); const n = hIdx - 1; setHIdx(n); setValue(n >= 0 ? history[n] : '') }
    else if (e.key === 'Tab') { e.preventDefault(); const m = commands.find((c) => c.startsWith(value.toLowerCase())); if (m) setValue(m) }
  }

  // boot sequence when the terminal first scrolls into view
  useEffect(() => {
    const el = out.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !booted.current) {
        booted.current = true
        setLines([{ kind: 'out', node: <span className="text-white/40">Last login: {new Date().toDateString()} on ttys001 — Galicia</span> }])
        setTimeout(() => setLines((l) => [...l, { kind: 'in', node: 'whoami' }, { kind: 'out', node: run('whoami') }]), 600)
        setTimeout(() => setLines((l) => [...l, { kind: 'out', node: <span className="text-white/40">{x.terminal.hint}</span> }]), 1100)
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    out.current?.scrollTo({ top: out.current.scrollHeight, behavior: 'smooth' })
  }, [lines])

  return (
    <section id="terminal" className="relative z-10 px-5 md:px-10 py-28 md:py-40">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.4fr] gap-12 items-center">
        <div>
          <SectionLabel index="06" label={x.sections.terminal} />
          <h2 className="section-title mt-8 !text-[clamp(2.4rem,5vw,4.5rem)]"><Split text={x.terminal.title} /></h2>
          <p className="mt-6 text-white/55 text-lg rv" data-reveal>{x.terminal.intro}</p>
          <div className="mt-8 flex flex-wrap gap-2 rv" data-reveal>
            {['help', 'about', 'skills', 'projects', 'contact', 'hire'].map((c) => (
              <button key={c} onClick={() => { submit(c); input.current?.focus({ preventScroll: true }) }} className="chip !text-xs !px-4 !py-2">$ {c}</button>
            ))}
          </div>
        </div>

        <div className="rv" data-reveal>
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#07070b]/90 backdrop-blur-xl shadow-[0_40px_120px_-30px_rgba(138,92,255,.45)]" onClick={() => input.current?.focus({ preventScroll: true })}>
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="flex-1 text-center font-mono text-[11px] text-white/35">alex@galicia — zsh — 80×24</span>
            </div>
            <div ref={out} data-lenis-prevent className="h-[420px] overflow-y-auto p-5 font-mono text-[13px] leading-6 text-white/85 space-y-1">
              {lines.map((l, i) => (
                <div key={i} className={l.kind === 'in' ? 'flex gap-2' : 'pl-0 pb-2'}>
                  {l.kind === 'in' && <span className="text-acid shrink-0">alex@galicia ~ %</span>}
                  <div className="min-w-0 break-words">{l.node}</div>
                </div>
              ))}
              <div className="flex gap-2 items-center">
                <span className="text-acid shrink-0">alex@galicia ~ %</span>
                <input
                  ref={input}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKey}
                  aria-label="Terminal input"
                  spellCheck={false}
                  autoCapitalize="off"
                  autoComplete="off"
                  className="flex-1 bg-transparent outline-none caret-acid text-white"
                />
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{ background: 'repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 3px)' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
