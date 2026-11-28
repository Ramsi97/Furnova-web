import { useState } from 'react'
import { Mail } from 'lucide-react'
import { api } from '../../lib/api'

export default function Newsletter({ settings }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const submit = async (e) => {
    e.preventDefault()
    setStatus({ state: 'loading', message: '' })
    try {
      await api('/subscribe', { method: 'POST', body: { email } })
      setEmail('')
      setStatus({ state: 'done', message: 'Thanks for subscribing!' })
    } catch (err) {
      setStatus({ state: 'error', message: err.message })
    }
  }

  return (
    <section className="bg-soft py-16">
      <div className="container-x max-w-2xl text-center">
        <p className="section-tag mb-2 justify-center">{settings.newsletterTagline}</p>
        <h2 className="text-2xl font-semibold sm:text-3xl">{settings.newsletterTitle}</h2>
        <p className="mt-3 text-xs text-muted">{settings.newsletterSubtitle}</p>

        <form onSubmit={submit} className="mx-auto mt-6 flex max-w-md items-center gap-2 rounded-full bg-white p-1.5 shadow-sm">
          <Mail className="ml-3 h-4 w-4 shrink-0 text-brand" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Email Address"
            aria-label="Email address"
            className="min-w-0 flex-1 bg-transparent px-1 text-sm outline-none"
          />
          <button type="submit" disabled={status.state === 'loading'} className="btn-accent px-5 py-2 text-xs">
            Subscribe
          </button>
        </form>
        {status.message && (
          <p className={`mt-3 text-xs ${status.state === 'error' ? 'text-red-600' : 'text-brand'}`}>{status.message}</p>
        )}
      </div>
    </section>
  )
}
