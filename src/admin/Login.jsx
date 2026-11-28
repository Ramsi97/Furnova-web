import { useState } from 'react'
import { Lock } from 'lucide-react'
import { api } from '../lib/api'

export default function Login({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const { token } = await api('/auth/login', { method: 'POST', body: { password } })
      onLogin(token)
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-soft p-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand">
          <Lock className="h-5 w-5" />
        </span>
        <h1 className="mt-4 text-center text-xl font-semibold">Store Admin</h1>
        <p className="mt-1 text-center text-sm text-muted">Log in to update your store's photos and text.</p>

        <label htmlFor="password" className="mt-6 mb-1 block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoFocus
          required
          className="input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={busy} className="btn-brand mt-6 w-full">
          {busy ? 'Logging in…' : 'Log in'}
        </button>
        <a href="/" className="mt-4 block text-center text-xs text-muted hover:text-brand">
          ← Back to store
        </a>
      </form>
    </div>
  )
}
