import './globals.css'
import type { Metadata } from 'next'
import { Inter, IBM_Plex_Mono } from 'next/font/google'
import { SITE_NAME, SITE_URL } from './config/site'
import { ThemeProvider } from './components/ThemeProvider'
import Header from './components/Header'
import Footer from './components/Footer'

const interFont = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
})

const monoFont = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Charan Katkam | Full Stack & AI Developer',
  description:
    'Full Stack Developer and AI Engineer from Hyderabad. Building intelligent web apps with React, Next.js, Python, and IBM Granite AI. Open to 2026 internships.',
  keywords: [
    'Full Stack Developer',
    'AI Engineer',
    'React',
    'Next.js',
    'Hyderabad',
    'Internship 2026',
  ],
  openGraph: {
    title: 'Charan Katkam | Full Stack & AI Developer',
    description:
      'Portfolio of Charan Katkam - AI-powered web and full-stack software engineering projects.',
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Charan Katkam Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Charan Katkam | Full Stack & AI Developer',
    description:
      'Portfolio of Charan Katkam - AI-powered web and full-stack software engineering projects.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${interFont.variable} ${monoFont.variable}`}>
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[color:var(--color-accent)] focus:text-[color:var(--color-on-accent)] focus:font-medium focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
