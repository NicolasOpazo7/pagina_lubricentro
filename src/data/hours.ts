import { useEffect, useState } from 'react'
import { SCHEDULE } from './site'

/** Hora actual en Chile continental, independiente de la zona del visitante. */
function nowInChile() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Santiago',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
const DAY_NAMES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']

export type OpenStatus = { open: boolean; text: string; today: number }

export function getOpenStatus(): OpenStatus {
  const { day, minutes } = nowInChile()
  const current = SCHEDULE[day].find(([a, b]) => minutes >= a && minutes < b)
  if (current) return { open: true, text: `Abierto · cierra a las ${fmt(current[1])}`, today: day }

  const laterToday = SCHEDULE[day].find(([a]) => minutes < a)
  if (laterToday) return { open: false, text: `Cerrado · abre a las ${fmt(laterToday[0])}`, today: day }

  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    if (SCHEDULE[d].length) {
      const when = i === 1 ? 'mañana' : `el ${DAY_NAMES[d]}`
      return { open: false, text: `Cerrado · abre ${when} a las ${fmt(SCHEDULE[d][0][0])}`, today: day }
    }
  }
  return { open: false, text: 'Cerrado', today: day }
}

export function useOpenStatus() {
  const [status, setStatus] = useState(getOpenStatus)
  useEffect(() => {
    const id = setInterval(() => setStatus(getOpenStatus()), 60_000)
    return () => clearInterval(id)
  }, [])
  return status
}
