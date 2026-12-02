import { useEffect, useState } from 'react'
import { Navigation, Phone } from 'lucide-react'
import { BUSINESS, LINKS, WA_MESSAGES, waLink } from '../data/site'
import { WhatsAppIcon } from './ui'

/**
 * Barra de acciones del teléfono: llamar, cómo llegar y WhatsApp, siempre al alcance del pulgar.
 * Aparece cuando el botón principal del hero sale de la pantalla y se oculta
 * en la sección de Ubicación, que ya muestra esas mismas acciones.
 */
export function MobileActionBar() {
  const [pastHero, setPastHero] = useState(false)
  const [atLocation, setAtLocation] = useState(false)

  useEffect(() => {
    const cta = document.getElementById('hero-cta')
    const location = document.getElementById('ubicacion')
    const observers: IntersectionObserver[] = []
    if (cta) {
      const o = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0))
      o.observe(cta)
      observers.push(o)
    }
    if (location) {
      const o = new IntersectionObserver(([e]) => setAtLocation(e.isIntersecting), { rootMargin: '0px 0px -40% 0px' })
      o.observe(location)
      observers.push(o)
    }
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const visible = pastHero && !atLocation

  return (
    <nav
      aria-label="Acciones rápidas"
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-navy-950/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md transition-[transform,opacity] duration-500 ease-[var(--ease-out-expo)] lg:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <div className="grid grid-cols-[1fr_1fr_1.35fr] gap-2 px-3 py-2.5">
        <a
          href={BUSINESS.phoneHref}
          tabIndex={visible ? undefined : -1}
          className="flex min-h-13 flex-col items-center justify-center gap-0.5 text-[0.75rem] font-semibold text-white/85 transition-colors active:bg-white/10"
        >
          <Phone className="h-5 w-5" strokeWidth={1.75} />
          Llamar
        </a>
        <a
          href={LINKS.directions}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? undefined : -1}
          className="flex min-h-13 flex-col items-center justify-center gap-0.5 text-[0.75rem] font-semibold text-white/85 transition-colors active:bg-white/10"
        >
          <Navigation className="h-5 w-5" strokeWidth={1.75} />
          Cómo llegar
        </a>
        <a
          href={waLink(WA_MESSAGES.general)}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? undefined : -1}
          className="btn-primary min-h-13 gap-2 px-3 text-[0.9375rem]"
        >
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp
        </a>
      </div>
    </nav>
  )
}
