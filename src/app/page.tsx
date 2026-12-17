'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import Marquee from '@/components/Marquee'
import AboutSection from '@/components/AboutSection'
import StatsSection from '@/components/StatsSection'
import JourneySection from '@/components/JourneySection'
import SkillsSection from '@/components/SkillsSection'
import ServicesSection from '@/components/ServicesSection'
import ProjectsSection from '@/components/ProjectsSection'
import TerminalSection from '@/components/TerminalSection'
import EducationSection from '@/components/EducationSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import { Cursor, Preloader, ScrollProgress, SmoothScroll, useRevealObserver } from '@/components/ui/chrome'
import { scrollToId } from '@/components/ui/fx'
import { useLanguage } from '@/lib/LanguageContext'

const Experience = dynamic(() => import('@/components/three/Experience'), { ssr: false })

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('hero')
  const { language } = useLanguage()
  useRevealObserver(language)

  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'projects', 'education', 'contact']
    const handleScroll = () => {
      const mid = window.innerHeight * 0.4
      let current = 'hero'
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= mid) current = id
      }
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen bg-ink text-white overflow-x-clip">
      <SmoothScroll />
      <Preloader />
      <Experience />
      <div className="vignette" />
      <div className="grain" aria-hidden />
      <Cursor />
      <ScrollProgress />

      <Navigation activeSection={activeSection} scrollToSection={scrollToId} />

      <main className="relative">
        <HeroSection scrollToSection={scrollToId} />
        <Marquee />
        <AboutSection />
        <StatsSection />
        <JourneySection />
        <SkillsSection />
        <ServicesSection />
        <ProjectsSection />
        <TerminalSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
