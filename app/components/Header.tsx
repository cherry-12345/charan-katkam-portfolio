'use client'

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { motion } from 'framer-motion'

type NavItem = {
  id: string
  label: string
  href: string
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const { resolvedTheme, setTheme } = useTheme()
  const pathname = usePathname()
  const isHome = pathname === '/'

  const navItems = useMemo<NavItem[]>(
    () => [
      { id: 'about', label: 'About', href: '/#about' },
      { id: 'skills', label: 'Skills', href: '/#skills' },
      { id: 'media', label: 'Media', href: '/#media' },
      { id: 'experience', label: 'Experience', href: '/#experience' },
      { id: 'projects', label: 'Projects', href: '/#projects' },
      { id: 'insights', label: 'Insights', href: isHome ? '/#insights' : '/insights' },
      { id: 'contact', label: 'Contact', href: '/#contact' },
    ],
    [isHome]
  )

  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false
  )

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isHome) return

    const sectionIds = ['hero', 'about', 'skills', 'media', 'experience', 'projects', 'insights', 'contact']
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible?.target.id) {
          setActiveSection(visible.target.id)
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [isHome])

  const darkMode = mounted && resolvedTheme === 'dark'

  const isItemActive = (item: NavItem) => {
    if (!isHome && item.id === 'insights' && pathname.startsWith('/insights')) {
      return true
    }
    return isHome && activeSection === item.id
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[color:var(--color-header)] shadow-xl border-b-2 border-[color:var(--color-border)] backdrop-blur-md'
          : 'bg-[color:var(--color-header)] border-b-2 border-[color:var(--color-border)]'
      }`}
    >
      <div className="container-max section-padding">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/#hero"
            className="text-xl font-semibold text-[color:var(--color-text)] font-heading tracking-[-0.01em] hover:opacity-90 transition-opacity"
          >
            Charan Katkam
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex gap-6">
            {navItems.map((item) => {
              const active = isItemActive(item)
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={active ? 'location' : undefined}
                  className={`text-[0.76rem] font-medium uppercase tracking-[0.26em] transition-all duration-300 relative ${
                    active
                      ? 'text-[color:var(--color-accent)]'
                      : 'text-[color:var(--color-muted)] hover:text-[color:var(--color-accent)]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="activeSection"
                      className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[color:var(--color-accent)]"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme(darkMode ? 'light' : 'dark')}
              className="relative h-10 w-16 rounded-full border border-[color:var(--color-border)] studio-surface"
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={darkMode}
              suppressHydrationWarning
            >
              <motion.span
                animate={{ x: darkMode ? 30 : 4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className={`absolute top-1 h-8 w-8 rounded-full flex items-center justify-center ${
                  darkMode ? 'bg-orange-500 text-gray-900' : 'bg-gray-800 text-white'
                }`}
              >
                {darkMode ? (
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M19.07 4.93l-1.41 1.41M6.34 17.66l-1.41 1.41" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9.37 5.51A7 7 0 0 0 18.49 14.63 7 7 0 1 1 9.37 5.51Z" />
                  </svg>
                )}
              </motion.span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-2xl studio-surface"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                <span
                  className={`block h-0.5 bg-[color:var(--color-text)] transition-transform ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-1' : ''
                  }`}
                />
                <span
                  className={`block h-0.5 bg-[color:var(--color-text)] transition-opacity ${
                    isMobileMenuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`block h-0.5 bg-[color:var(--color-text)] transition-transform ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-1' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden studio-surface border-t border-[color:var(--color-border)]">
            <nav aria-label="Mobile navigation" className="py-4 space-y-1">
              {navItems.map((item) => {
                const active = isItemActive(item)
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-current={active ? 'location' : undefined}
                    className={`block w-full text-left px-4 py-2 text-[0.76rem] font-medium uppercase tracking-[0.22em] transition-colors ${
                      active
                        ? 'text-[color:var(--color-accent)] bg-[color:var(--color-bg)]'
                        : 'text-[color:var(--color-muted)] hover:text-[color:var(--color-accent)]'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
