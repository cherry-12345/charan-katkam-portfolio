'use client'

import { useState, type FormEvent } from 'react'
import { AUTHOR, LINKS } from '../config/site'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

const contactInfo = [
  {
    icon: '📧',
    label: 'Email',
    value: AUTHOR.email,
    link: LINKS.email,
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/charan-katkam-160135259',
    link: LINKS.linkedin,
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/cherry-12345',
    link: LINKS.github,
  },
  {
    icon: '📍',
    label: 'Location',
    value: AUTHOR.location,
    link: null,
  },
]

export default function ContactSection() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    // Honeypot check
    if (formData.get('_gotcha')) {
      setStatus('success')
      form.reset()
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch(LINKS.formspree, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        const data = (await response.json().catch(() => null)) as
          | { errors?: Array<{ message?: string }> }
          | null
        const msg =
          data?.errors?.map((e) => e.message).filter(Boolean).join(', ') ||
          'Unable to send message right now. Please try emailing directly.'
        setErrorMessage(msg)
        setStatus('error')
      }
    } catch {
      setErrorMessage(
        'Network error while sending your message. Please try again or email directly.'
      )
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 md:py-28 bg-[color:var(--color-bg)]">
      <div className="container-max section-padding">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-medium text-[color:var(--color-text)] mb-4 tracking-tight">
            Let&apos;s Connect
          </h2>
          <div className="w-24 h-1 bg-[color:var(--color-accent)] mx-auto mb-6" />
          <p className="text-lg text-[color:var(--color-muted)] max-w-2xl mx-auto">
            Ready to collaborate on your next project? Let&apos;s discuss how we can build something together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-10">
            <div>
              <h3 className="text-2xl font-medium text-[color:var(--color-text)] mb-6">
                Get In Touch
              </h3>
              <p className="text-[color:var(--color-muted)] mb-8 leading-relaxed">
                I&apos;m always open to discussing new opportunities, interesting projects,
                or just having a chat about technology and engineering. Feel free to reach out!
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="flex items-center space-x-4 p-4 studio-surface rounded-2xl hover:shadow-md transition-shadow"
                >
                  <div className="text-2xl" aria-hidden="true">
                    {info.icon}
                  </div>
                  <div>
                    <div className="font-medium text-[color:var(--color-text)]">
                      {info.label}
                    </div>
                    {info.link ? (
                      <a
                        href={info.link}
                        target={info.link.startsWith('http') ? '_blank' : undefined}
                        rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-[color:var(--color-accent)] hover:underline"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div className="text-[color:var(--color-muted)]">{info.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Resume Download */}
            <div className="studio-surface p-6 rounded-2xl">
              <h4 className="text-lg font-medium text-[color:var(--color-text)] mb-3">
                Download My Resume
              </h4>
              <p className="text-[color:var(--color-muted)] mb-4">
                Get a detailed overview of my experience, skills, and projects.
              </p>
              <a
                href={LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 btn-primary"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                View Resume (PDF)
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="studio-surface p-8 rounded-2xl">
            <h3 className="text-2xl font-medium text-[color:var(--color-text)] mb-6">
              Send a Message
            </h3>

            <form
              action={LINKS.formspree}
              method="POST"
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Honeypot field for basic spam mitigation */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div>
                <label
                  htmlFor="name"
                  className="block text-xs uppercase tracking-[0.25em] text-[color:var(--color-muted)] font-mono mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  maxLength={100}
                  className="w-full px-4 py-3 border border-[color:var(--color-border)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[color:var(--color-accent)] bg-[color:var(--color-surface)] text-[color:var(--color-text)] transition-colors"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs uppercase tracking-[0.25em] text-[color:var(--color-muted)] font-mono mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  maxLength={150}
                  suppressHydrationWarning
                  className="w-full px-4 py-3 border border-[color:var(--color-border)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[color:var(--color-accent)] bg-[color:var(--color-surface)] text-[color:var(--color-text)] transition-colors"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs uppercase tracking-[0.25em] text-[color:var(--color-muted)] font-mono mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  maxLength={2000}
                  rows={5}
                  className="w-full px-4 py-3 border border-[color:var(--color-border)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[color:var(--color-accent)] bg-[color:var(--color-surface)] text-[color:var(--color-text)] transition-colors resize-none"
                  placeholder="Tell me about your project or opportunity!"
                />
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 text-sm text-[color:var(--color-text)]"
                >
                  Message sent successfully. Thank you for reaching out — I&apos;ll reply soon.
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  aria-live="polite"
                  className="p-4 rounded-2xl border border-red-500/40 bg-red-500/10 text-sm text-[color:var(--color-text)]"
                >
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              <p className="text-xs text-[color:var(--color-muted)] leading-relaxed">
                Your name, email, and message are submitted via Formspree solely to respond to your inquiry.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
