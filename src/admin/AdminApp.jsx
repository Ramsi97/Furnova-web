import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { api, getToken, setToken } from '../lib/api'
import { ToastProvider } from './Toast'
import Login from './Login'
import Layout from './Layout'
import Overview from './Overview'
import CollectionPage from './CollectionPage'
import SettingsPage from './SettingsPage'
import SubscribersPage from './SubscribersPage'

const AdminContext = createContext(null)
export const useAdmin = () => useContext(AdminContext)

export default function AdminApp() {
  const [token, setTok] = useState(getToken)
  const [content, setContent] = useState(null)
  const [loadError, setLoadError] = useState('')

  const logout = useCallback(() => {
    setToken(null)
    setTok(null)
  }, [])

  useEffect(() => {
    window.addEventListener('furnova:logout', logout)
    return () => window.removeEventListener('furnova:logout', logout)
  }, [logout])

  useEffect(() => {
    if (!token) return
    api('/auth/me', { auth: true })
      .then(() => api('/content'))
      .then(setContent)
      .catch((e) => setLoadError(e.message))
  }, [token])

  const login = (t) => {
    setToken(t)
    setLoadError('')
    setTok(t)
  }

  // Replace one collection (or settings) in local state after a save.
  const patch = useCallback((key, value) => setContent((c) => ({ ...c, [key]: value })), [])

  return (
    <ToastProvider>
      {!token ? (
        <Login onLogin={login} />
      ) : loadError ? (
        <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
          <p className="font-semibold">Could not load the admin panel</p>
          <p className="text-sm text-muted">{loadError}</p>
          <button type="button" className="btn-brand" onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      ) : !content ? (
        <div className="flex min-h-screen items-center justify-center">
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-brand-light border-t-brand" />
        </div>
      ) : (
        <AdminContext.Provider value={{ content, patch, logout }}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Overview />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="subscribers" element={<SubscribersPage />} />
              <Route path="s/:key" element={<CollectionPage />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Route>
          </Routes>
        </AdminContext.Provider>
      )}
    </ToastProvider>
  )
}
