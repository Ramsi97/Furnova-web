import { useEffect, useState } from 'react'

export function useCountdown(endsAt) {
  const target = endsAt ? new Date(endsAt).getTime() : NaN
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (Number.isNaN(target)) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [target])

  const left = Number.isNaN(target) ? 0 : Math.max(0, target - now)
  const s = Math.floor(left / 1000)
  return {
    active: left > 0,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  }
}

export const pad = (n) => String(n).padStart(2, '0')
