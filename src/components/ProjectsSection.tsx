'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Github, ArrowUpRight, ArrowRight, Trophy, FolderGit2 } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/lib/LanguageContext'
import { GITHUB, MORE_REPOS, PROJECTS } from '@/lib/data'
import { SectionLabel, Split, Tilt } from './ui/fx'

gsap.registerPlugin(ScrollTrigger)

const ProjectsSection = () => {
  const { t, x, language } = useLanguage()
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const [prog, setProg] = useState(0)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const tr = track.current!
      const dist = () => tr.scrollWidth - window.innerWidth
      const tween = gsap.to(tr, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => '+=' + dist(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            setProg(self.progress)
            setIdx(Math.min(PROJECTS.length - 1, Math.max(0, Math.floor(self.progress * (PROJECTS.length + 1.2) - 0.4))))
          },
          onRefresh: () => window.dispatchEvent(new Event('app:refresh')),
        },
      })
      // per-card parallax on the images while scrolling horizontally
      tr.querySelectorAll<HTMLElement>('[data-par]').forEach((img) => {
        gsap.fromTo(img, { xPercent: -8 }, {
          xPercent: 8, ease: 'none',
          scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        })
      })
      return () => tween.kill()
    })
    return () => mm.revert()
  }, [language])

  return (
    <section id="projects" ref={section} className="relative z-10 lg:h-screen lg:overflow-hidden py-28 lg:py-0">
      {/* HUD */}
      <div className="hidden lg:flex absolute bottom-10 left-10 right-10 z-20 items-center gap-6 pointer-events-none">
        <span className="font-mono text-xs text-white/50 tabular-nums">
          <span className="text-acid">{String(idx + 1).padStart(2, '0')}</span> / {String(PROJECTS.length).padStart(2, '0')}
        </span>
        <span className="relative flex-1 h-px bg-white/10">
          <span className="absolute inset-y-0 left-0 bg-acid" style={{ width: `${prog * 100}%` }} />
        </span>
        <span className="kicker flex items-center gap-2">{x.projects.scrollHint} <ArrowRight className="w-3 h-3" /></span>
      </div>

      <div ref={track} className="flex flex-col lg:flex-row lg:h-full lg:items-center gap-8 lg:gap-10 px-5 md:px-10 lg:pl-16 lg:pr-[20vw] lg:w-max">
        {/* Intro panel */}
        <div className="lg:w-[38vw] shrink-0">
          <SectionLabel index="05" label={x.sections.projects} />
          <h2 className="section-title mt-8"><Split text={t.projects.title} /></h2>
          <p className="mt-8 text-white/55 text-lg max-w-md rv" data-reveal>{x.projects.intro}</p>
          <div className="mt-10 hidden lg:flex font-display font-black text-[10rem] leading-none outline-text opacity-40">0{PROJECTS.length}</div>
        </div>

        {PROJECTS.map((p, i) => (
          <Tilt
            key={p.key}
            as="article"
            max={6}
            data-cursor="view"
            className="group relative shrink-0 w-full lg:w-[min(72vw,1050px)] lg:h-[72vh] rounded-[32px] overflow-hidden glass rv"
            data-reveal
          >
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="grid lg:grid-cols-[1.15fr_1fr] h-full">
              {/* image */}
              <div className="relative h-72 lg:h-full overflow-hidden" style={{ background: p.contain ? `radial-gradient(circle at 40% 40%, #fff7ef, #ffd9b8 45%, ${p.accent} 120%)` : `radial-gradient(circle at 30% 30%, ${p.accent}40, #08080c 70%)` }}>
                <div data-par className="absolute -inset-x-[10%] inset-y-0">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className={`${p.contain ? 'object-contain p-12 lg:p-20' : 'object-cover'} transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110`}
                  />
                </div>
                {!p.contain && <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-transparent via-transparent to-ink-900/90" />}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-overlay" style={{ background: `radial-gradient(500px circle at var(--gx,50%) var(--gy,50%), ${p.accent}, transparent 60%)` }} />
                <span className="absolute top-6 left-6 font-display font-black text-7xl lg:text-8xl text-white/90 mix-blend-difference">0{i + 1}</span>
                {p.final && (
                  <span className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full bg-ink/80 backdrop-blur px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-acid border border-acid/30">
                    <Trophy className="w-3.5 h-3.5" /> {x.projects.finalProject}
                  </span>
                )}
              </div>
              {/* info */}
              <div className="relative p-8 lg:p-12 flex flex-col bg-ink-900/60">
                <div className="flex items-center justify-between">
                  <span className="w-3 h-3 rounded-full" style={{ background: p.accent, boxShadow: `0 0 20px ${p.accent}` }} />
                  <span className="grid place-items-center w-12 h-12 rounded-full border border-white/15 group-hover:bg-white group-hover:text-ink transition-all duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
                <h3 className="font-display font-black text-5xl lg:text-6xl tracking-tight mt-auto mb-6">{p.title}</h3>
                <p className="text-white/65 leading-relaxed mb-8">{t.projects[p.key].description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {p.tech.map((tech) => <span key={tech} className="chip">{tech}</span>)}
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-white/80 group-hover:text-acid transition-colors">
                  <Github className="w-4 h-4" /> Github · {x.projects.viewCode}
                </span>
              </div>
            </a>
          </Tilt>
        ))}

        {/* More on GitHub */}
        <div className="shrink-0 w-full lg:w-[min(46vw,640px)] lg:h-[72vh] rounded-[32px] conic-border rv" data-reveal>
          <div className="h-full rounded-[32px] bg-ink-900/90 backdrop-blur-xl p-8 lg:p-10 flex flex-col">
            <FolderGit2 className="w-8 h-8 text-acid" />
            <h3 className="font-display font-black text-4xl mt-6">{x.projects.moreTitle}</h3>
            <p className="text-white/55 mt-3 mb-8">{x.projects.moreDesc}</p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-sm overflow-auto" data-lenis-prevent>
              {MORE_REPOS.map((r) => (
                <a key={r.name} href={`${GITHUB}/${r.name}`} target="_blank" rel="noopener noreferrer" className="group/r flex items-center justify-between py-2.5 border-b border-white/5 hover:border-acid/50 transition-colors">
                  <span className="truncate text-white/75 group-hover/r:text-acid group-hover/r:translate-x-1 transition-all">{r.name}</span>
                  <span className="text-white/25 text-xs">{r.year}</span>
                </a>
              ))}
            </div>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn-primary mt-auto self-start">
              <span>{x.projects.allRepos}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
