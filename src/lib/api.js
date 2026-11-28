// Base URL of Furnova-backend. Empty = same origin (Vite dev proxy or a
// reverse proxy in production). Set VITE_API_URL when the API lives elsewhere.
export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

const TOKEN_KEY = 'furnova_admin_token'

export const getToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}
export const setToken = (t) => {
  try {
    if (t) localStorage.setItem(TOKEN_KEY, t)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {
    /* storage unavailable */
  }
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

export async function api(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {}
  if (auth) headers.Authorization = `Bearer ${getToken()}`
  const isForm = body instanceof FormData
  if (body && !isForm) headers['Content-Type'] = 'application/json'

  let res
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method,
      headers,
      body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
    })
  } catch {
    throw new ApiError('Cannot reach the server. Is the backend running?', 0)
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 401 && auth) {
      setToken(null)
      window.dispatchEvent(new Event('furnova:logout'))
    }
    throw new ApiError(data.error || `Request failed (${res.status})`, res.status)
  }
  return data
}

export function uploadImage(file) {
  const form = new FormData()
  form.append('image', file)
  return api('/upload', { method: 'POST', body: form, auth: true })
}

// Turn a stored image value into something an <img> can load.
export function imageUrl(src) {
  if (!src) return ''
  if (src.startsWith('/uploads/')) return API_URL + src
  return src
}
