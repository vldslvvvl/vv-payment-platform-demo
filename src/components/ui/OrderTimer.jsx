import { useState, useEffect, useRef } from 'react'

const DEBIT_DURATION_MS = 60 * 60 * 1000
const CREDIT_DURATION_MS = 15 * 60 * 1000

/**
 * Обратный отсчёт для ордера. Debit — 1 час, credit — 15 минут.
 * @param {{ orderType: 'debit' | 'credit', createdAt: string, onExpire?: () => void }} props
 */
export default function OrderTimer({ orderType, createdAt, onExpire }) {
  const [remainingMs, setRemainingMs] = useState(null)
  const onExpireRef = useRef(onExpire)
  onExpireRef.current = onExpire

  useEffect(() => {
    const duration = orderType === 'debit' ? DEBIT_DURATION_MS : CREDIT_DURATION_MS
    const start = new Date(createdAt).getTime()
    if (Number.isNaN(start)) {
      setRemainingMs(0)
      return
    }
    const deadline = start + duration

    const tick = () => {
      const now = Date.now()
      const left = Math.max(0, deadline - now)
      setRemainingMs(left)
      if (left <= 0 && onExpireRef.current) {
        onExpireRef.current()
        onExpireRef.current = null
      }
    }

    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [orderType, createdAt])

  if (remainingMs === null) return <span>—</span>
  if (remainingMs <= 0) return <span className="text-danger whitespace-nowrap">Истёк</span>

  const totalSeconds = Math.floor(remainingMs / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const mm = String(minutes).padStart(2, '0')
  const ss = String(seconds).padStart(2, '0')

  return <span className="tabular-nums whitespace-nowrap text-danger">{mm}:{ss}</span>
}
