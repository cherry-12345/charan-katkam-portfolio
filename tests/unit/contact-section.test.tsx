import { describe, expect, it, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ContactSection from '../../app/components/ContactSection'

describe('ContactSection', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('renders accessible form inputs, resume PDF link, and privacy note', () => {
    render(<ContactSection />)

    expect(screen.getByLabelText(/Your Name/i)).toBeRequired()
    expect(screen.getByLabelText(/Email Address/i)).toBeRequired()
    expect(screen.getByLabelText(/Message/i)).toBeRequired()
    expect(screen.getByRole('link', { name: /View Resume/i })).toHaveAttribute(
      'href',
      '/Charan_Resume_Dev.pdf'
    )
    expect(screen.getByText(/submitted via Formspree/i)).toBeInTheDocument()
  })

  it('shows success feedback when Formspree accepts submission', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: true }), { status: 200 })
    )

    render(<ContactSection />)

    fireEvent.change(screen.getByLabelText(/Your Name/i), { target: { value: 'Jane Doe' } })
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'jane@example.com' },
    })
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Interested in discussing an internship.' },
    })
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }))

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/Message sent successfully/i)
    })
  })

  it('shows error feedback when submission fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network error'))

    render(<ContactSection />)

    fireEvent.change(screen.getByLabelText(/Your Name/i), { target: { value: 'Jane Doe' } })
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'jane@example.com' },
    })
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Hello' },
    })
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }))

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/Network error/i)
    })
  })
})
