import { ArrowUpRight, Star } from 'lucide-react'
import { BUSINESS, BRANDS, LINKS, STOCK, WA_MESSAGES, unsplash, waLink } from '../data/site'
import { useOpenStatus } from '../data/hours'
import { StockTag, WhatsAppIcon } from './ui'

const LINES: { text: string; accent?: boolean }[] = [
  { text: 'Compras' },
  { text: 'tu aceite,' },
  { text: 'te lo cambiamos' },
  { text: 'al tiro.', accent: true },
]

// React 18 no reconoce fetchPriority en camelCase
const highPriority = { fetchpriority: 'high' } as Record<string, string>

export function Hero() {
  const status = useOpenStatus()
  const img = STOCK.hero

  return (
    <>
      <section id="inicio" className="relative isolate bg-navy-950 lg:grid lg:min-h-[100svh] lg:grid-cols-12">
        {/* Fotografía: protagonista a la derecha en escritorio, arriba en móvil */}
        <div className="hero-photo relative h-[38svh] min-h-[220px] max-h-[380px] overflow-hidden sm:h-[46svh] sm:max-h-none bg-navy-800 lg:order-2 lg:col-span-6 lg:h-auto xl:col-span-7">
          <img
            src={unsplash(img, 1600)}
            srcSet={`${unsplash(img, 800)} 800w, ${unsplash(img, 1400)} 1400w, ${unsplash(img, 2200)} 2200w`}
            sizes="(min-width:1280px) 58vw, (min-width:1024px) 50vw, 100vw"
            alt="Imagen referencial: aceite de motor vertido durante un cambio de aceite"
            {...highPriority}
            className="hero-parallax absolute inset-0 h-full w-full object-cover object-[30%_40%]"
          />
          {/* Sombra solo donde se apoya el texto del header, no sobre toda la foto */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-navy-950/70 to-transparent" />
          <StockTag className="left-3 top-[4.5rem] sm:left-auto sm:right-3 sm:top-auto sm:bottom-3" />
        </div>

        {/* Panel acanalado, como el revestimiento de la fachada */}
        <div className="ribbed relative z-10 flex flex-col bg-navy-900 lg:order-1 lg:col-span-6 lg:justify-end xl:col-span-5">
          {/* Placa con el número del local: señalética, no adorno */}
          <a
            href="#ubicacion"
            className="hero-fade group absolute -top-9 right-5 flex items-center gap-3.5 bg-white py-2.5 pl-3.5 pr-4 text-navy-900 sm:-top-[5.25rem] sm:right-8 sm:block sm:px-4 sm:pb-3 sm:pt-2.5 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.6)] lg:top-auto lg:right-auto lg:bottom-16 lg:left-[calc(100%+1.5rem)]"
            style={{ animationDelay: '650ms' }}
          >
            <span className="display tnum block text-[2.625rem] leading-[0.85] sm:text-[3.25rem] lg:text-[4.5rem]">1994</span>
            <span className="block border-l border-navy-900/12 pl-3.5 sm:border-0 sm:pl-0">
            <span className="label block whitespace-nowrap !text-[0.5625rem] text-ink-soft sm:mt-1.5">
              Av. Huamachuco<span className="hidden sm:inline"> · {BUSINESS.city}</span>
            </span>
            <span className="mt-1.5 flex items-center gap-1.5 whitespace-nowrap text-[0.75rem] font-semibold sm:mt-2 sm:border-t sm:border-navy-900/10 sm:pt-2">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${status.open ? 'bg-emerald-500 shadow-[0_0_0_3px_rgb(16_185_129/0.2)]' : 'bg-steel'}`}
              />
              {status.text}
            </span>
            </span>
          </a>

          {/* Contenedor de consulta: el titular se escala con el ancho real del panel, no de la ventana */}
          <div className="px-5 pb-10 pt-12 [container-type:inline-size] sm:px-8 sm:pb-14 sm:pt-12 lg:pl-[max(3rem,calc((100vw-84rem)/2+3rem))] lg:pr-8 lg:pb-16 lg:pt-36">
            <h1 className="display text-[clamp(2.75rem,12.6vw,3.25rem)] text-white sm:text-[min(4.25rem,16cqi)] lg:text-[clamp(3rem,16cqi,5.75rem)]">
              <span className="sr-only">Lubricentro Arto en San Clemente: </span>
              {LINES.map((l, i) => (
                <span key={l.text} className="hero-line">
                  <span className={l.accent ? 'text-arto' : undefined} style={{ animationDelay: `${120 + i * 70}ms` }}>
                    {l.text}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-fade mt-5 max-w-[30rem] text-base sm:mt-7 sm:text-[1.0625rem] leading-relaxed text-white/72" style={{ animationDelay: '450ms' }}>
              Lubricantes, filtros y repuestos de marcas reconocidas, con cambio de aceite en el mismo local de{' '}
              {BUSINESS.city}.
            </p>

            <div className="hero-fade mt-7 flex flex-wrap items-center gap-x-7 gap-y-1 sm:mt-9" style={{ animationDelay: '550ms' }}>
              <a
                id="hero-cta"
                href={waLink(WA_MESSAGES.oilChange)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary min-h-14 px-6 text-base max-sm:w-full"
              >
                <WhatsAppIcon /> Consultar cambio de aceite
              </a>
              <a href={LINKS.directions} target="_blank" rel="noopener noreferrer" className="link-arrow min-h-12 text-white">
                Cómo llegar <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <a
              href={LINKS.reviews}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-fade group mt-8 flex min-h-12 items-center gap-2.5 border-t border-white/12 pt-4 sm:mt-12 sm:inline-flex sm:pt-5 text-[0.875rem] text-white/65 lg:mt-16"
              style={{ animationDelay: '700ms' }}
            >
              <Star className="h-4 w-4 fill-safety text-safety" />
              <span>
                <strong className="font-semibold text-white">{BUSINESS.rating.toString().replace('.', ',')}</strong> en Google ·{' '}
                <span className="underline decoration-white/25 underline-offset-4 transition-colors group-hover:decoration-white">
                  {BUSINESS.reviewCount} opiniones
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Marcas observadas en el local: tipografía, sin logotipos inventados */}
      <section aria-label="Marcas disponibles" className="border-b border-concrete-dark bg-white">
        <div className="container-x flex flex-col gap-3 py-6 md:flex-row md:items-center md:gap-10 md:py-7">
          <p className="label shrink-0 text-ink-soft">En el mostrador</p>
          <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-1 md:gap-x-10">
            {BRANDS.map((b, i) => (
              <li
                key={b}
                className={`display uppercase ${i === 0 ? 'text-[1.75rem] text-navy-900 md:text-[2.125rem]' : 'text-[1.375rem] text-navy-900/55 md:text-[1.625rem]'}`}
              >
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
