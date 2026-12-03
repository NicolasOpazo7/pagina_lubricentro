import { Accessibility, Armchair, Navigation, Phone } from 'lucide-react'
import { BUSINESS, HOURS_TABLE, LINKS, WA_MESSAGES, waLink } from '../data/site'
import { useOpenStatus } from '../data/hours'
import { Reveal, WhatsAppIcon } from './ui'

export function Location() {
  const status = useOpenStatus()

  return (
    <section id="ubicacion" className="bg-navy-900 text-white">
      <div className="floor-line" aria-hidden="true" />
      <div className="container-x grid gap-10 py-16 md:py-28 lg:grid-cols-12 lg:gap-12 lg:py-32">
        <Reveal className="lg:col-span-5">
          {/* La dirección es el titular: es lo que la persona viene a buscar */}
          <h2 className="display text-[3rem] sm:text-[4rem] lg:text-[4.5rem]">
            {BUSINESS.street}
          </h2>
          <p className="mt-4 text-[1.0625rem] text-white/70">
            {BUSINESS.city}, {BUSINESS.region}. Sobre la Ruta 115-CH.
          </p>
          {/* Comodidades verificadas en Google Maps y en reseñas */}
          <ul className="mt-5 flex flex-col gap-2 text-[0.9375rem] text-white/80 sm:flex-row sm:gap-6">
            <li className="flex items-center gap-2">
              <Armchair className="h-4 w-4 text-safety" strokeWidth={2} aria-hidden="true" /> Sala de espera
            </li>
            <li className="flex items-center gap-2">
              <Accessibility className="h-4 w-4 text-safety" strokeWidth={2} aria-hidden="true" /> Acceso y estacionamiento para silla de ruedas
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
            <a href={LINKS.directions} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-14 px-6 text-base">
              <Navigation className="h-4 w-4" /> Cómo llegar
            </a>
            <a href={waLink(WA_MESSAGES.visit)} target="_blank" rel="noopener noreferrer" className="btn-line-light min-h-14 px-6 text-base">
              <WhatsAppIcon className="h-4 w-4" /> ¿Atienden hoy?
            </a>
          </div>

          <div className="mt-10 grid gap-6 border-t border-white/15 pt-6 sm:mt-12 sm:gap-10 sm:pt-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div>
              <p className="label text-steel">Teléfono y WhatsApp</p>
              <a href={BUSINESS.phoneHref} className="tnum mt-1 inline-flex min-h-12 items-center gap-2 text-[1.375rem] font-semibold hover:text-safety active:text-safety">
                <Phone className="h-5 w-5 text-white/50" strokeWidth={1.75} />
                {BUSINESS.phoneDisplay}
              </a>
            </div>

            <div>
              <p className="label text-steel">Horario</p>
              <p className={`mt-2 flex items-center gap-2 text-[0.9375rem] font-semibold ${status.open ? 'text-emerald-400' : 'text-white/75'}`}>
                <span aria-hidden="true" className={`h-2 w-2 rounded-full ${status.open ? 'bg-emerald-400' : 'bg-steel'}`} />
                {status.text}
              </p>
            </div>
          </div>

          <dl className="tnum mt-6 text-[0.9375rem]">
            {HOURS_TABLE.map((row) => {
              const isToday = row.days.includes(status.today)
              return (
                <div
                  key={row.label}
                  className={`flex items-start justify-between gap-x-6 border-b border-white/10 py-3 ${
                    isToday ? 'text-white' : 'text-white/60'
                  }`}
                >
                  <dt className="flex items-center gap-2 pt-px">
                    {isToday && <span aria-hidden="true" className="h-3.5 w-1 bg-safety" />}
                    {row.label}
                    {isToday && <span className="sr-only">(hoy)</span>}
                  </dt>
                  <dd className="text-right">
                    {row.value.split(' · ').map((v) => (
                      <span key={v} className="block">
                        {v}
                      </span>
                    ))}
                  </dd>
                </div>
              )
            })}
          </dl>
          <p className="mt-3 text-[0.75rem] text-white/45">Los horarios pueden variar en festivos.</p>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={100}>
          <div className="relative -mx-5 h-[300px] overflow-hidden bg-navy-800 sm:mx-0 sm:h-[440px] lg:h-full lg:min-h-[560px]">
            <iframe
              title="Mapa de Lubricentro Arto en San Clemente"
              src={LINKS.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
            />
          </div>
          <a href={LINKS.maps} target="_blank" rel="noopener noreferrer" className="link-arrow mt-2 min-h-12 text-[0.9375rem] text-white/75">
            Abrir en Google Maps
          </a>
        </Reveal>
      </div>
    </section>
  )
}
