'use client'

import { useEffect, useRef, useState } from 'react'
import { Code, Database, Palette, Cloud, Globe, Server, Move3d } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'
import { ALL_TECHS, SKILLS, SkillKey } from '@/lib/data'
import { SectionLabel, Split, spot } from './ui/fx'

const icons: Record<SkillKey, JSX.Element> = {
  frontend: <Code className="w-5 h-5" />,
  backend: <Server className="w-5 h-5" />,
  database: <Database className="w-5 h-5" />,
  cmsDesign: <Palette className="w-5 h-5" />,
  devopsCloud: <Cloud className="w-5 h-5" />,
  tools: <Globe className="w-5 h-5" />,
}

/** DOM-based 3D tag sphere: drag / fling to rotate, hover a category to highlight its tags. */
function TagSphere({ active }: { active: SkillKey | null }) {
  const box = useRef<HTMLDivElement>(null)
  const tags = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const el = box.current
    if (!el) return
    const n = ALL_TECHS.length
    const pts = ALL_TECHS.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i + 1) / n)
      const theta = Math.sqrt(n * Math.PI) * phi
      return { x: Math.cos(theta) * Math.sin(phi), y: Math.sin(theta) * Math.sin(phi), z: Math.cos(phi) }
    })
    let ax = 0.0025, ay = 0.004
    let dragging = false
    let lx = 0, ly = 0
    let visible = true
    let raf = 0
    const rot = { x: 0, y: 0 }

    const down = (e: PointerEvent) => { dragging = true; lx = e.clientX; ly = e.clientY; el.setPointerCapture(e.pointerId) }
    const move = (e: PointerEvent) => {
      if (!dragging) {
        const r = el.getBoundingClientRect()
        const mx = (e.clientX - r.left) / r.width - 0.5
        const my = (e.clientY - r.top) / r.height - 0.5
        ay += (mx * 0.02 - ay) * 0.05
        ax += (-my * 0.02 - ax) * 0.05
        return
      }
      ay = (e.clientX - lx) * 0.004
      ax = -(e.clientY - ly) * 0.004
      lx = e.clientX; ly = e.clientY
    }
    const up = () => { dragging = false }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(el)

    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      rot.x += ax; rot.y += ay
      if (!dragging) { ax *= 0.985; ay *= 0.985; if (Math.abs(ay) < 0.002) ay = 0.002 * Math.sign(ay || 1) }
      const R = el.clientWidth * 0.4
      const cx = Math.cos(rot.x), sx = Math.sin(rot.x), cy = Math.cos(rot.y), sy = Math.sin(rot.y)
      pts.forEach((p, i) => {
        const y1 = p.y * cx - p.z * sx
        const z1 = p.y * sx + p.z * cx
        const x2 = p.x * cy + z1 * sy
        const z2 = -p.x * sy + z1 * cy
        const t = tags.current[i]
        if (!t) return
        const s = (z2 + 2) / 3
        t.style.transform = `translate(-50%,-50%) translate3d(${x2 * R}px, ${y1 * R}px, 0) scale(${s})`
        t.style.opacity = String(0.2 + ((z2 + 1) / 2) * 0.8)
        t.style.zIndex = String(Math.round(z2 * 100) + 100)
        t.style.filter = z2 < -0.3 ? `blur(${(-z2 - 0.3) * 2}px)` : 'none'
      })
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div ref={box} data-cursor="drag" className="relative aspect-square w-full max-w-[560px] mx-auto touch-none select-none">
      <div className="absolute inset-[12%] rounded-full border border-white/5" />
      <div className="absolute inset-[30%] rounded-full blur-3xl opacity-40" style={{ background: 'var(--aurora)' }} />
      {ALL_TECHS.map((tt, i) => (
        <span
          key={tt.tech}
          ref={(n) => { tags.current[i] = n }}
          className={`absolute left-1/2 top-1/2 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-xs md:text-sm border transition-[background,color,border-color] duration-300 ${
            active === tt.key ? 'bg-acid text-ink border-acid font-bold' : active ? 'border-white/5 text-white/30 bg-transparent' : 'border-white/10 text-white bg-ink/70'
          }`}
        >
          {tt.tech}
        </span>
      ))}
    </div>
  )
}

const SkillsSection = () => {
  const { t, x } = useLanguage()
  const [active, setActive] = useState<SkillKey | null>(null)

  return (
    <section id="skills" className="relative z-10 px-5 md:px-10 py-28 md:py-40">
      <div className="max-w-7xl mx-auto">
        <SectionLabel index="03" label={x.sections.skills} />
        <div className="grid lg:grid-cols-2 gap-12 items-center mt-8">
          <div>
            <h2 className="section-title"><Split text={t.skills.title} /></h2>
            <p className="mt-8 text-white/55 text-lg max-w-md rv" data-reveal>{x.skills.intro}</p>
            <div className="mt-8 flex items-center gap-6 rv" data-reveal>
              <div className="font-display font-black text-6xl aurora-text">{ALL_TECHS.length}</div>
              <div className="kicker">{x.skills.count}</div>
              <div className="ml-auto lg:ml-0 flex items-center gap-2 kicker"><Move3d className="w-4 h-4" /> {x.skills.drag}</div>
            </div>
          </div>
          <div className="rv" data-reveal>
            <TagSphere active={active} />
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILLS.map((s, i) => (
            <div
              key={s.key}
              onPointerMove={spot}
              onPointerEnter={() => setActive(s.key)}
              onPointerLeave={() => setActive(null)}
              className={`spotlight glass rounded-3xl p-7 rv group ${i === 0 || i === 4 ? 'lg:col-span-2' : ''}`}
              data-reveal
              style={{ ['--d' as string]: (i % 3) * 0.08 }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-white/5 text-acid group-hover:bg-acid group-hover:text-ink group-hover:rotate-12 transition-all duration-500">{icons[s.key]}</span>
                  <h3 className="font-display text-xl font-bold">{t.skills.categories[s.key]}</h3>
                </div>
                <span className="font-mono text-xs text-white/30">{String(s.techs.length).padStart(2, '0')}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {s.techs.map((tech) => (
                  <span key={tech} className="chip">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
