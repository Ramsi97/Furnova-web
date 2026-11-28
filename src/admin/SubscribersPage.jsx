import { useEffect, useState } from 'react'
import { Copy } from 'lucide-react'
import { api } from '../lib/api'
import { useToast } from './Toast'

export default function SubscribersPage() {
  const toast = useToast()
  const [list, setList] = useState(null)

  useEffect(() => {
    api('/subscribers', { auth: true })
      .then(setList)
      .catch((e) => toast(e.message, 'error'))
  }, [toast])

  const copyAll = async () => {
    try {
      await navigator.clipboard.writeText(list.map((s) => s.email).join(', '))
      toast('Emails copied')
    } catch {
      toast('Could not copy', 'error')
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Newsletter Subscribers</h1>
          <p className="mt-1 text-sm text-muted">People who signed up with the newsletter form.</p>
        </div>
        {list?.length > 0 && (
          <button type="button" onClick={copyAll} className="btn-ghost py-2">
            <Copy className="h-4 w-4" /> Copy all emails
          </button>
        )}
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
        {!list ? (
          <p className="p-6 text-sm text-muted">Loading…</p>
        ) : !list.length ? (
          <p className="p-6 text-sm text-muted">No subscribers yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-xs text-muted">
              <tr>
                <th className="px-4 py-2 font-medium">Email</th>
                <th className="px-4 py-2 font-medium">Signed up</th>
              </tr>
            </thead>
            <tbody>
              {[...list].reverse().map((s) => (
                <tr key={s.email} className="border-t border-gray-100">
                  <td className="px-4 py-2">{s.email}</td>
                  <td className="px-4 py-2 text-muted">{new Date(s.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
