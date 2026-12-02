import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { BUSINESS, NAV, WA_MESSAGES, waLink } from '../data/site'
import { useOpenStatus } from '../data/hours'
import { Logo, WhatsAppIcon } from './ui'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const status = useOpenStatus()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Resalta la sección visible en el menú
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          solid ? 'border-b border-white/8 bg-navy-950/92 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
          <a href="#inicio" aria-label="Lubricentro Arto, ir al inicio" onClick={() => setOpen(false)} className="-my-1.5 py-1.5">
            <Logo />
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {NAV.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'true' : undefined}
                    className={`relative py-2 text-[0.875rem] font-medium transition-colors duration-200 ${
                      active === id ? 'text-white' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-arto transition-transform duration-300 ease-[var(--ease-out-expo)] ${
                        active === id ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <a
              href={BUSINESS.phoneHref}
              className="tnum hidden items-center gap-2 px-3 text-[0.875rem] font-medium text-white/75 transition-colors hover:text-white xl:inline-flex"
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={waLink(WA_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hidden min-h-10 px-4 text-[0.875rem] sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={BUSINESS.phoneHref}
              aria-label={`Llamar al ${BUSINESS.phoneDisplay}`}
              className="grid h-11 w-11 place-items-center text-white active:bg-white/10 sm:hidden"
            >
              <Phone className="h-5 w-5" strokeWidth={1.75} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              className="-mr-2 grid h-11 w-11 place-items-center text-white lg:hidden"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil: fuera del header, porque su backdrop-blur crearía un contenedor para los elementos fixed */}
      <div
        id="menu-movil"
        className={`ribbed fixed inset-x-0 top-16 bottom-0 z-40 bg-navy-950 transition-[opacity,visibility] duration-200 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="Móvil" className="container-x flex h-full flex-col overflow-y-auto pb-6 pt-2">
          <ul className="flex flex-col">
            {NAV.map(({ id, label }, i) => (
              <li
                key={id}
                className="border-b border-white/10"
                style={{
                  transition: 'opacity 400ms var(--ease-out-expo), transform 500ms var(--ease-out-expo)',
                  transitionDelay: open ? `${60 + i * 40}ms` : '0ms',
                  opacity: open ? 1 : 0,
                  transform: open ? 'none' : 'translateY(10px)',
                }}
              >
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`display flex items-center justify-between py-3.5 text-[2.25rem] uppercase active:text-arto ${
                    active === id ? 'text-arto' : 'text-white'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#ubicacion"
            onClick={() => setOpen(false)}
            className="mt-6 flex min-h-12 items-center gap-2.5 text-[0.9375rem] text-white/75"
          >
            <span aria-hidden="true" className={`h-2 w-2 rounded-full ${status.open ? 'bg-emerald-400' : 'bg-steel'}`} />
            <span>
              <span className={status.open ? 'font-semibold text-emerald-400' : 'font-semibold text-white'}>{status.text}</span>
              <span className="block text-[0.8125rem] text-white/55">
                {BUSINESS.street}, {BUSINESS.city}
              </span>
            </span>
          </a>
          <div className="mt-auto flex flex-col gap-3 pb-[env(safe-area-inset-bottom)]">
            <a href={waLink(WA_MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-14 text-base">
              <WhatsAppIcon /> Escribir por WhatsApp
            </a>
            <a href={BUSINESS.phoneHref} className="btn-line-light tnum min-h-14 text-base">
              <Phone className="h-5 w-5" /> Llamar al {BUSINESS.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
