import { ArrowDown, Star } from 'lucide-react'
import { BUSINESS, BRANDS, LINKS, STOCK, WA_MESSAGES, unsplash, waLink } from '../data/site'
import { useOpenStatus } from '../data/hours'
import { StockTag, WhatsAppIcon } from './ui'

/** Frase principal: en chileno, con humor y una promesa clara. */
const LINES: { text: string; accent?: boolean }[] = [
  { text: 'Tu regalón' },
  { text: 'pide aceite.' },
  { text: 'Aquí lo', accent: true },
  { text: 'regaloneamos.', accent: true },
]

// React 18 no reconoce fetchPriority en camelCase
const highPriority = { fetchpriority: 'high' } as Record<string, string>

export function Hero() {
  const status = useOpenStatus()
  const img = STOCK.hero

  return (
    <>
      <section id="inicio" className="ribbed relative isolate overflow-hidden bg-navy-900 lg:flex lg:min-h-[100svh] lg:items-end">
        <div className="container-x grid gap-10 pb-12 pt-24 sm:pt-28 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-16 lg:pt-36">
          {/* Texto: la frase es la protagonista */}
          <div className="[container-type:inline-size] lg:col-span-8">
            <h1 className="display text-[clamp(2.75rem,18cqi,6.5rem)] text-white lg:text-[clamp(4rem,15.5cqi,8.75rem)]">
              <span className="sr-only">Lubricentro Arto en San Clemente: </span>
              {LINES.map((l, i) => (
                <span key={l.text} className="hero-line">
                  <span className={l.accent ? 'text-arto' : undefined} style={{ animationDelay: `${100 + i * 80}ms` }}>
                    {l.text}
                  </span>
                </span>
              ))}
            </h1>

            <p
              className="hero-fade mt-6 max-w-[34rem] text-base leading-relaxed text-white/75 sm:text-[1.125rem] lg:mt-8"
              style={{ animationDelay: '480ms' }}
            >
              Cambio de aceite y filtro, alineación, balanceo y frenos en {BUSINESS.street}, {BUSINESS.city}. Tráelo o
              escríbenos, y te lo dejamos listo.
            </p>

            <div className="hero-fade mt-7 flex flex-wrap items-center gap-x-7 gap-y-1 lg:mt-9" style={{ animationDelay: '580ms' }}>
              <a
                id="hero-cta"
                href={waLink(WA_MESSAGES.oilChange)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary min-h-14 px-6 text-base max-sm:w-full"
              >
                <WhatsAppIcon /> Escríbenos por WhatsApp
              </a>
              <a href="#servicios" className="link-arrow min-h-12 text-white">
                Ver servicios <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            <a
              href={LINKS.reviews}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-fade group mt-6 inline-flex min-h-12 items-center gap-2.5 text-[0.875rem] text-white/65 lg:mt-8"
              style={{ animationDelay: '680ms' }}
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

          {/* Foto secundaria con la placa del local */}
          <figure className="relative lg:col-span-4 lg:mb-2">
            <div className="hero-photo relative aspect-[16/10] overflow-hidden bg-navy-800 sm:aspect-[16/9] lg:aspect-[4/5]">
              <img
                src={unsplash(img, 900)}
                srcSet={`${unsplash(img, 600)} 600w, ${unsplash(img, 900)} 900w, ${unsplash(img, 1300)} 1300w`}
                sizes="(min-width:1024px) 30vw, 100vw"
                alt="Imagen referencial: aceite de motor vertido durante un cambio de aceite"
                {...highPriority}
                className="absolute inset-0 h-full w-full object-cover object-[30%_45%]"
              />
              <StockTag className="right-2 top-2" />
            </div>

            {/* Placa con el número del local: señalética, no adorno */}
            <a
              href="#ubicacion"
              className="hero-fade absolute -bottom-5 left-4 flex items-center gap-3.5 bg-white py-2.5 pl-3.5 pr-4 text-navy-900 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.6)] lg:-left-8 lg:bottom-8"
              style={{ animationDelay: '760ms' }}
            >
              <span className="display tnum block text-[2.625rem] leading-[0.85] lg:text-[3.25rem]">1994</span>
              <span className="block border-l border-navy-900/12 pl-3.5">
                <span className="label block whitespace-nowrap !text-[0.5625rem] text-ink-soft">Av. Huamachuco</span>
                <span className="mt-1.5 flex items-center gap-1.5 whitespace-nowrap text-[0.75rem] font-semibold">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${status.open ? 'bg-emerald-500 shadow-[0_0_0_3px_rgb(16_185_129/0.2)]' : 'bg-steel'}`}
                  />
                  {status.text}
                </span>
              </span>
            </a>
          </figure>
        </div>
      </section>

      {/* Marcas observadas en el local: tipografía, sin logotipos inventados */}
      <section aria-label="Marcas disponibles" className="border-b border-concrete-dark bg-white">
        <div className="container-x flex flex-col gap-3 pb-6 pt-10 md:flex-row md:items-center md:gap-10 md:py-7">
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
