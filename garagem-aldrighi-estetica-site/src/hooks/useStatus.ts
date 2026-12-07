import { useEffect, useState } from 'react'
import { statusAgora } from '../lib/horario'

/** Status aberto/fechado, recalculado a cada minuto. */
export function useStatus() {
  const [status, setStatus] = useState(statusAgora)
  useEffect(() => {
    const id = window.setInterval(() => setStatus(statusAgora()), 60_000)
    return () => window.clearInterval(id)
  }, [])
  return status
}
