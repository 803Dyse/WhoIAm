'use client'

import { useEffect, useRef, useState, ReactNode, CSSProperties, ElementType } from 'react'

/* ---------------- Smooth scroll helpers ---------------- */
type LenisLike = { scrollTo: (t: string | number | HTMLElement, o?: Record<string, unknown>) => void }
export function scrollToId(id: string) {
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis
  const el = document.getElementById(id)
  if (!el) return
  const target = (el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el) as HTMLElement
  if (lenis) lenis.scrollTo(target, { duration: 1.6, offset: 0 })
  else target.scrollIntoView({ behavior: 'smooth' })
}

/* ---------------- Split text (word mask reveal) ---------------- */
export function Split({ text, className = '', delay = 0, as: Tag = 'span' }: { text: string; className?: string; delay?: number; as?: ElementType }) {
  const words = text.split(' ')
  return (
    <Tag className={`split ${className}`} data-reveal style={{ '--d': delay } as CSSProperties} aria-label={text}>
      {words.map((w, i) => (
        <span className="w" key={i + w} aria-hidden>
          <span style={{ '--i': i } as CSSProperties}>{w}</span>
        </span>
      ))}
    </Tag>
  )
}

/* ---------------- Scroll-scrubbed word highlight ---------------- */
export function ScrubText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)))
      el.style.setProperty('--p', p.toFixed(3))
      raf = requestAnimationFrame(update)
    }
    raf = requestAnimationFrame(update)
    return () => cancelAnimationFrame(raf)
  }, [])
  const words = text.split(' ')
  return (
    <p ref={ref} className={`scrub-words ${className}`} style={{ '--n': words.length } as CSSProperties}>
      {words.map((w, i) => (
        <span key={i} className="sw" style={{ '--i': i } as CSSProperties}>
          {w}{' '}
        </span>
      ))}
    </p>
  )
}

/* ---------------- Scramble / decode text ---------------- */
const GLYPHS = '!<>-_\\/[]{}—=+*^?#01ABCDEFXYZ'
export function Scramble({ text, className = '', trigger = true, speed = 1 }: { text: string; className?: string; trigger?: boolean; speed?: number }) {
  const [out, setOut] = useState(text)
  useEffect(() => {
    if (!trigger) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setOut(text); return }
    let frame = 0
    let raf = 0
    const total = Math.max(18, text.length * 2) / speed
    const run = () => {
      frame++
      const progress = frame / total
      setOut(
        text
          .split('')
          .map((ch, i) => {
            if (ch === ' ') return ' '
            if (i / text.length < progress) return ch
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join('')
      )
      if (progress < 1) raf = requestAnimationFrame(run)
      else setOut(text)
    }
    raf = requestAnimationFrame(run)
    return () => cancelAnimationFrame(raf)
  }, [text, trigger, speed])
  return <span className={className}>{out}</span>
}

/* ---------------- Magnetic wrapper ---------------- */
export function Magnetic({ children, strength = 0.35, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover: hover)').matches) return
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = e.clientX - (r.left + r.width / 2)
      const y = e.clientY - (r.top + r.height / 2)
      el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`
    }
    const leave = () => { el.style.transform = 'translate3d(0,0,0)' }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [strength])
  return (
    <div ref={ref} className={`inline-block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${className}`}>
      {children}
    </div>
  )
}

/* ---------------- Mouse spotlight (sets --mx/--my) ---------------- */
export function spot(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

/* ---------------- 3D tilt card ---------------- */
export function Tilt({ children, className = '', max = 10, as: Tag = 'div', ...rest }: { children: ReactNode; className?: string; max?: number; as?: ElementType; [k: string]: unknown }) {
  const ref = useRef<HTMLElement>(null)
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(1200px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateZ(0)`
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
    el.style.setProperty('--gx', `${px * 100}%`)
    el.style.setProperty('--gy', `${py * 100}%`)
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'perspective(1200px) rotateX(0) rotateY(0)'
  }
  return (
    <Tag
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`transition-transform duration-500 ease-out [transform-style:preserve-3d] will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* ---------------- Section label ---------------- */
export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-4 rv" data-reveal>
      <span className="font-mono text-xs text-acid">({index})</span>
      <span className="h-px w-12 bg-gradient-to-r from-acid to-transparent" />
      <span className="kicker">{label}</span>
    </div>
  )
}

/* ---------------- Count up ---------------- */
export function CountUp({ to, duration = 2, className = '', suffix = '' }: { to: number; duration?: number; className?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / (duration * 1000))
        const eased = 1 - Math.pow(1 - p, 4)
        setVal(Math.round(to * eased))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to, duration])
  return <span ref={ref} className={className}>{val}{suffix}</span>
}

/* ---------------- Local clock (Galicia) ---------------- */
export function useMadridTime() {
  const [time, setTime] = useState('--:--:--')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', second: '2-digit' })
    const id = setInterval(() => setTime(fmt.format(new Date())), 1000)
    setTime(fmt.format(new Date()))
    return () => clearInterval(id)
  }, [])
  return time
}
