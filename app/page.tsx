import type { Metadata } from 'next'
import StructuredData from './components/StructuredData'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import MediaShowcaseSection from './components/MediaShowcaseSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import InsightsSection from './components/InsightsSection'
import ContactSection from './components/ContactSection'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
  openGraph: {
    url: '/',
  },
}

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen">
      <StructuredData />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <MediaShowcaseSection />
      <ExperienceSection />
      <ProjectsSection />
      <InsightsSection />
      <ContactSection />
    </main>
  )
}
