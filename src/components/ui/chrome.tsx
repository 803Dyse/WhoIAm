'use client'

import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/lib/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

/* ---------------- Lenis smooth scroll + ScrollTrigger sync ---------------- */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), touchMultiplier: 1.4 })
    ;(window as unknown as { __lenis: Lenis }).__lenis = lenis
    lenis.on('scroll', (l: Lenis) => {
      ScrollTrigger.update()
      const v = Math.max(-1, Math.min(1, l.velocity / 40))
      document.documentElement.style.setProperty('--velocity', v.toFixed(3))
    })
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])
  return null
}

/* ---------------- Preloader ---------------- */
export function Preloader() {
  const { x } = useLanguage()
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis
    lenis?.stop()
    const total = reduced ? 100 : 2000
    const start = performance.now()
    let raf = 0
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / total)
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(step)
      else {
        setDone(true)
        setTimeout(() => {
          document.documentElement.classList.add('loaded')
          ;(window as unknown as { __lenis?: Lenis }).__lenis?.start()
          window.dispatchEvent(new Event('app:refresh'))
        }, 350)
        setTimeout(() => setGone(true), 1600)
      }
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [])

  if (gone) return null
  return (
    <div className="fixed inset-0 z-[200] pointer-events-none" aria-hidden>
      {/* shutters */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-full flex-1 bg-ink border-r border-white/[0.03]"
            style={{
              transform: done ? 'translateY(-101%)' : 'translateY(0)',
              transition: `transform 1s cubic-bezier(.77,0,.175,1) ${0.25 + i * 0.06}s`,
            }}
          />
        ))}
      </div>
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ opacity: done ? 0 : 1, transform: done ? 'scale(.96)' : 'none', transition: 'all .6s cubic-bezier(.16,1,.3,1)' }}
      >
        <div className="relative w-28 h-28 mb-10">
          <div className="absolute inset-0 rounded-full border border-white/10" />
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" fill="none" stroke="url(#pg)" strokeWidth="1.5" strokeDasharray="301.6" strokeDashoffset={301.6 - (301.6 * count) / 100} strokeLinecap="round" />
            <defs>
              <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#c8ff2e" />
                <stop offset="50%" stopColor="#22e1ff" />
                <stop offset="100%" stopColor="#8a5cff" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-display font-black text-2xl aurora-text">AM</div>
        </div>
        <div className="font-display font-black text-[18vw] md:text-[11vw] leading-none tabular-nums tracking-tighter text-white">
          {String(count).padStart(3, '0')}
        </div>
        <div className="kicker mt-6 flex items-center gap-3">
          <span className="inline-block w-2 h-2 rounded-full bg-acid" style={{ animation: 'blink 1s steps(1) infinite' }} />
          {x.preloader}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Custom cursor ---------------- */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    document.documentElement.classList.add('has-cursor')
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ringPos = { ...pos }
    let scale = 1, targetScale = 1
    let raf = 0
    const move = (e: PointerEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
      const t = e.target as HTMLElement
      const tagged = t.closest('[data-cursor]') as HTMLElement | null
      const interactive = t.closest('a, button, input, [role="button"]')
      if (tagged) {
        targetScale = 4.2
        if (label.current) label.current.textContent = tagged.dataset.cursor || ''
        ring.current?.classList.add('is-label')
      } else {
        targetScale = interactive ? 1.9 : 1
        if (label.current) label.current.textContent = ''
        ring.current?.classList.remove('is-label')
      }
    }
    const down = () => { targetScale *= 0.75 }
    const up = () => { targetScale /= 0.75 }
    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16
      ringPos.y += (pos.y - ringPos.y) * 0.16
      scale += (targetScale - scale) * 0.15
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`
      if (ring.current) ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${scale})`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <div className="hidden [@media(hover:hover)_and_(pointer:fine)]:block" aria-hidden>
      <div ref={dot} className="fixed left-0 top-0 z-[300] w-1.5 h-1.5 rounded-full bg-acid pointer-events-none mix-blend-difference" />
      <div
        ref={ring}
        className="group fixed left-0 top-0 z-[299] w-9 h-9 rounded-full border border-white/60 pointer-events-none mix-blend-difference flex items-center justify-center [&.is-label]:bg-white [&.is-label]:border-transparent transition-[background,border-color] duration-300"
      >
        <span ref={label} className="font-mono text-[3px] uppercase tracking-widest text-ink font-bold" />
      </div>
    </div>
  )
}

/* ---------------- Scroll progress bar ---------------- */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    const loop = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      const p = h > 0 ? window.scrollY / h : 0
      if (ref.current) ref.current.style.transform = `scaleX(${p})`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <div ref={ref} className="fixed top-0 left-0 right-0 h-[2px] z-[120] origin-left" style={{ background: 'var(--aurora)', transform: 'scaleX(0)' }} />
}

/* ---------------- Global reveal observer ---------------- */
export function useRevealObserver(dep: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.is-in)')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}
