import { BUSINESS, HOURS_TABLE, LINKS, NAV, WA_MESSAGES, waLink } from '../data/site'
import { Logo, WhatsAppIcon } from './ui'

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-navy-950 pb-32 pt-14 sm:pt-16 text-[0.875rem] text-white/60 sm:pb-12">
      <div className="container-x grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo className="h-16" />
          <p className="mt-4 max-w-xs">Lubricentro, repuestos y serviteca en San Clemente, Región del Maule.</p>
        </div>

        <nav aria-label="Pie de página" className="hidden sm:block">
          <h2 className="label text-white">Navegación</h2>
          <ul className="mt-4 space-y-2">
            {NAV.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-11 items-center transition-colors hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic">
          <h2 className="label text-white">Contacto</h2>
          <ul className="mt-3 space-y-0 sm:mt-4">
            <li>
              <a href={LINKS.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-white">
                {BUSINESS.street}, {BUSINESS.city}
              </a>
            </li>
            <li>
              <a href={BUSINESS.phoneHref} className="inline-flex min-h-11 items-center transition-colors hover:text-white">
                <span className="tnum">{BUSINESS.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={waLink(WA_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </li>
          </ul>
        </address>

        <div>
          <h2 className="label text-white">Horario</h2>
          <dl className="tnum mt-4 space-y-2">
            {HOURS_TABLE.map((r) => (
              <div key={r.label}>
                <dt className="text-white/80">{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="container-x mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {BUSINESS.fullName}
        </p>
        <p>Imágenes marcadas como referenciales: Unsplash.</p>
      </div>
    </footer>
  )
}
