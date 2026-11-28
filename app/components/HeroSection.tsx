'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const ROLES = [
  'Full Stack Developer & AI Engineer',
  'Next.js · TypeScript · Python',
  'Open to 2026 Internships',
]

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return

    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [prefersReducedMotion])

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden studio-grid hero-grid-enhanced py-28 md:py-36 bg-[color:var(--color-bg)]"
    >
      <div className="absolute top-[-120px] right-[-120px] w-[420px] h-[420px] bg-gradient-to-br from-[rgba(47,107,255,0.08)] to-[rgba(47,107,255,0.02)] rotate-[20deg] rounded-xl pointer-events-none z-0" />

      <div className="container-max section-padding relative z-10">
        <div className="text-center space-y-7">
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-[color:var(--color-muted)] font-mono">
            Portfolio Index
            <span className="h-px w-12 bg-[color:var(--color-border)]" />
          </span>

          <h1 className="text-6xl md:text-8xl font-semibold text-[color:var(--color-text)] leading-[0.92] tracking-tight relative max-w-4xl mx-auto">
            Charan Katkam
          </h1>

          <div
            className="text-2xl md:text-3xl font-normal text-[color:var(--color-muted)] overflow-hidden min-h-[2.5rem] md:min-h-[3rem]"
            aria-live="off"
          >
            {prefersReducedMotion ? (
              <span className="inline-block text-[color:var(--color-muted)] font-medium">
                {ROLES[0]}
              </span>
            ) : (
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="inline-block text-[color:var(--color-muted)] font-medium"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            )}
          </div>

          <p className="text-lg md:text-xl text-[color:var(--color-muted)] max-w-3xl mx-auto leading-relaxed">
            Full Stack Developer and AI Engineer building practical web applications, developer tooling, and computer-vision interfaces with Next.js, TypeScript, and Python.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="studio-surface rounded-2xl px-4 py-3 text-center">
              <p className="text-2xl font-medium text-[color:var(--color-text)]">6 Modules</p>
              <p className="text-xs uppercase tracking-[0.2em] font-mono text-[color:var(--color-muted)]">
                SmartSDLC AI Workflow
              </p>
            </div>
            <div className="studio-surface rounded-2xl px-4 py-3 text-center">
              <p className="text-2xl font-medium text-[color:var(--color-text)]">Full Stack</p>
              <p className="text-xs uppercase tracking-[0.2em] font-mono text-[color:var(--color-muted)]">
                Next.js · TypeScript · Python
              </p>
            </div>
            <div className="studio-surface rounded-2xl px-4 py-3 text-center">
              <p className="text-2xl font-medium text-[color:var(--color-text)]">4 Projects</p>
              <p className="text-xs uppercase tracking-[0.2em] font-mono text-[color:var(--color-muted)]">
                Live Demos & Open Source
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="#media" className="btn-primary">
              View Real Demos
            </a>
            <a href="#contact" className="btn-outline">
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 10, 0] }}
        transition={prefersReducedMotion ? undefined : { duration: 2, repeat: Infinity }}
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-[color:var(--color-border)] rounded-full flex justify-center">
          <div className="w-1 h-3 bg-[color:var(--color-muted)] rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  )
}
