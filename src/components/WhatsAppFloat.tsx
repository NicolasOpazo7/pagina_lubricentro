import { useEffect, useState } from 'react'
import { WA_MESSAGES, waLink } from '../data/site'
import { WhatsAppIcon } from './ui'

/** Botón flotante de escritorio. En el teléfono lo reemplaza MobileActionBar. */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={waLink(WA_MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className={`fixed bottom-4 right-4 z-40 hidden h-14 lg:flex items-center gap-2 rounded-full bg-wa pl-4 pr-4 font-semibold text-white shadow-[0_12px_28px_-10px_rgb(0_0_0/0.55)] transition-[opacity,transform,background-color] duration-500 ease-[var(--ease-out-expo)] hover:bg-[#189a4a] active:scale-95 sm:bottom-6 sm:right-6 sm:pr-5 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-[0.875rem] sm:inline">¿Consultas?</span>
    </a>
  )
}
