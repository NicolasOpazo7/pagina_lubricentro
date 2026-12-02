import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { STOCK, WA_MESSAGES, unsplash, waLink } from '../data/site'
import { Reveal, StockTag, WhatsAppIcon } from './ui'

/**
 * Servicios del local. Aceite, filtros y sala de espera aparecen en fuentes públicas;
 * alineación, balanceo y frenos los confirmó el cliente (02-12-2026). Ver DIAGNOSTICO.md.
 */
type Service = { name: string; text: string; ask: string }
type Group = { title: string; services: Service[] }

const GROUPS: Group[] = [
  {
    title: 'Mantención',
    services: [
      { name: 'Cambio de aceite y filtro', text: 'Con el lubricante que elijas en el mostrador.', ask: 'un cambio de aceite y filtro' },
      { name: 'Cambio de filtros', text: 'Aire, combustible y cabina: que respire tranquilo.', ask: 'cambio de filtros' },
      { name: 'Revisión de niveles', text: 'Refrigerante, frenos y dirección, a la medida.', ask: 'una revisión de niveles' },
    ],
  },
  {
    title: 'Frenos',
    services: [
      { name: 'Cambio de pastillas', text: 'Para que frene cuando tú quieras, no cuando él quiera.', ask: 'cambio de pastillas de freno' },
    ],
  },
  {
    title: 'Neumáticos y dirección',
    services: [
      { name: 'Alineación', text: 'Si el auto se tira para un lado, aquí lo enderezamos.', ask: 'alineación' },
      { name: 'Balanceo', text: 'Chao vibraciones en el volante.', ask: 'balanceo' },
    ],
  },
]

const serviceMsg = (ask: string) => `Hola, quisiera consultar por ${ask}. Mi vehículo es: `

/** La secuencia es el recorrido real del cliente dentro del local. */
const STEPS = [
  { n: '1', title: 'Nos cuentas qué necesita', text: 'En el mostrador te asesoramos con el aceite, los filtros o el repuesto.' },
  { n: '2', title: 'Lo atendemos en el elevador', text: 'Hacemos el trabajo en nuestra zona de servicio, en el mismo local.' },
  { n: '3', title: 'Esperas cómodo', text: 'Mientras tanto, te quedas en la sala de espera.' },
]

const INTERVALS = [5000, 10000, 15000]
const km = (n: number) => n.toLocaleString('es-CL')

/** Etiqueta de “próximo cambio”, como la que se pega en el parabrisas. */
function NextChangeSticker() {
  const [current, setCurrent] = useState('')
  const [interval, setStep] = useState(10000)
  const value = Number(current.replace(/\D/g, ''))
  const next = value > 0 ? value + interval : null

  const message = next
    ? `Hola, quisiera consultar por un cambio de aceite. Mi vehículo marca ${km(value)} km.`
    : WA_MESSAGES.oilChange

  return (
    <div className="relative bg-white shadow-[0_24px_50px_-30px_rgb(11_20_36/0.45)] ring-1 ring-navy-900/8">
      <div className="flex items-center justify-between bg-arto px-5 py-2.5 text-white">
        <span className="label">Próximo cambio</span>
        <span className="display text-xl uppercase leading-none">Arto.</span>
      </div>

      <div className="p-5 sm:p-6">
        <label htmlFor="km-actual" className="label block text-ink-soft">
          Kilometraje actual
        </label>
        <div className="mt-2 flex items-baseline border-b-2 border-navy-900 focus-within:border-arto">
          <input
            id="km-actual"
            inputMode="numeric"
            autoComplete="off"
            placeholder="Ej: 84.500"
            value={current ? km(value) : ''}
            onChange={(e) => setCurrent(e.target.value.replace(/\D/g, '').slice(0, 7))}
            className="tnum w-full bg-transparent py-1.5 text-2xl font-semibold text-navy-900 outline-none placeholder:font-normal placeholder:text-ink-soft/60"
          />
          <span className="label text-ink-soft">km</span>
        </div>

        <fieldset className="mt-5">
          <legend className="label text-ink-soft">Intervalo</legend>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {INTERVALS.map((i) => (
              <button
                key={i}
                type="button"
                aria-pressed={interval === i}
                onClick={() => setStep(i)}
                className={`tnum min-h-11 border text-[0.875rem] font-semibold transition-colors duration-150 ${
                  interval === i
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-navy-900/20 text-navy-900 hover:border-navy-900/60'
                }`}
              >
                {km(i)}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 border-t border-dashed border-navy-900/25 pt-4" aria-live="polite">
          <p className="label text-ink-soft">Cambiar a los</p>
          <p className="display tnum mt-1 h-[3.25rem] overflow-hidden text-[3.25rem] text-navy-900">
            {next ? (
              <span key={next} className="tick block">
                {km(next)} <span className="text-[0.45em] text-ink-soft">km</span>
              </span>
            ) : (
              <span className="text-navy-900/20">— km</span>
            )}
          </p>
        </div>

        <p className="mt-4 text-[0.8125rem] leading-snug text-ink-soft">
          El intervalo correcto depende del aceite y del manual de tu vehículo. Si tienes dudas, pregúntanos.
        </p>

        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full">
          <WhatsAppIcon className="h-4 w-4" /> Consultar cambio de aceite
        </a>
      </div>
    </div>
  )
}

export function Services() {
  return (
    <section id="servicios" className="bg-concrete py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[2.75rem] sm:text-[3.75rem] lg:col-span-8 lg:text-[4.75rem]">
            Todo lo que tu regalón necesita.
          </h2>
          <p className="max-w-sm text-[1.0625rem] leading-relaxed text-ink-soft lg:col-span-4 lg:justify-self-end lg:pb-2">
            Mantención, frenos y neumáticos en un mismo lugar. Toca un servicio y te respondemos por WhatsApp.
          </p>
        </Reveal>

        {/* Tablero de servicios: como el letrero del taller, agrupado por tipo de trabajo */}
        <Reveal className="ribbed mt-10 bg-navy-900 text-white md:mt-14">
          <div className="grid lg:grid-cols-3">
            {GROUPS.map((g, gi) => (
              <div
                key={g.title}
                className={`px-5 pb-3 pt-6 sm:px-8 lg:pb-6 lg:pt-8 ${gi > 0 ? 'border-t border-white/10 lg:border-l lg:border-t-0' : ''}`}
              >
                <h3 className="label flex items-center gap-2.5 text-safety">
                  <span aria-hidden="true" className="h-[3px] w-5 bg-safety" />
                  {g.title}
                </h3>
                <ul className="mt-2">
                  {g.services.map((sv, si) => (
                    <li key={sv.name} className={si > 0 ? 'border-t border-white/10' : ''}>
                      <a
                        href={waLink(serviceMsg(sv.ask))}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Consultar por ${sv.name} por WhatsApp`}
                        className="group -mx-3 flex items-center justify-between gap-4 px-3 py-4 transition-colors hover:bg-white/[0.04] active:bg-white/[0.07]"
                      >
                        <span className="min-w-0">
                          <span className="display block text-[1.75rem] uppercase sm:text-[2rem]">{sv.name}</span>
                          <span className="mt-1 block text-[0.9375rem] leading-snug text-white/65">{sv.text}</span>
                        </span>
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-white/50 transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-arto" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Recorrido: la línea amarilla es la marca de piso que guía al cliente */}
        <Reveal className="relative mt-14 md:mt-20">
          <div aria-hidden="true" className="floor-line lane-line absolute left-0 right-0 top-[1.85rem] hidden md:block" />
          {/* En el teléfono la línea de piso corre en vertical entre los números */}
          <div aria-hidden="true" className="floor-line-v lane-line-v absolute bottom-8 left-[1.625rem] top-8 w-1 md:hidden" />
          <ol className="relative grid gap-8 md:grid-cols-3 md:gap-8">
            {STEPS.map((s) => (
              <li key={s.n} className="relative flex gap-5 md:block">
                <span className="display tnum relative grid h-14 w-14 shrink-0 place-items-center bg-navy-900 text-[1.875rem] text-white md:h-[3.75rem] md:w-[3.75rem] md:text-[2rem]">
                  {s.n}
                </span>
                <div>
                  <h3 className="mt-1 text-[1.25rem] font-bold leading-tight [font-stretch:85%] md:mt-6 md:text-[1.4rem]">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-[19rem] text-[0.9375rem] leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-14 grid gap-8 md:mt-24 lg:grid-cols-12 lg:gap-10">
          <Reveal className="relative order-2 aspect-[16/10] overflow-hidden bg-navy-900 sm:aspect-auto sm:min-h-[420px] lg:order-none lg:col-span-7 lg:min-h-0">
            <img
              src={unsplash(STOCK.lift, 1200)}
              srcSet={`${unsplash(STOCK.lift, 700)} 700w, ${unsplash(STOCK.lift, 1200)} 1200w, ${unsplash(STOCK.lift, 1700)} 1700w`}
              sizes="(min-width:1024px) 55vw, 100vw"
              alt="Imagen referencial: vehículo sobre un elevador en una zona de servicio"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <StockTag className="left-3 top-3" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 to-transparent p-5 pt-16 sm:p-8 sm:pt-24">
              <p className="display max-w-md text-[1.75rem] text-white sm:text-[2.5rem]">Zona de servicio con elevadores</p>
            </div>
          </Reveal>

          <div className="order-1 flex flex-col gap-8 lg:order-none lg:col-span-5">
            <Reveal delay={80}>
              <NextChangeSticker />
            </Reveal>

            <Reveal delay={140}>
              <ul className="border-t border-navy-900/15">
                <li className="border-b border-navy-900/15">
                  <a
                    href={waLink(WA_MESSAGES.parts)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-2 flex items-center justify-between gap-6 px-2 py-5 transition-colors active:bg-navy-900/5"
                  >
                    <span>
                      <span className="block text-[1.1875rem] font-bold [font-stretch:85%]">¿Buscas un repuesto?</span>
                      <span className="mt-0.5 block text-[0.9375rem] text-ink-soft">
                        Te ayudamos a encontrar la pieza correcta para tu vehículo.
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-arto transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
                <li className="border-b border-navy-900/15">
                  <a
                    href={waLink(WA_MESSAGES.otherService)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-2 flex items-center justify-between gap-6 px-2 py-5 transition-colors active:bg-navy-900/5"
                  >
                    <span>
                      <span className="block text-[1.1875rem] font-bold [font-stretch:85%]">¿Otro servicio?</span>
                      <span className="mt-0.5 block text-[0.9375rem] text-ink-soft">Pregúntanos por WhatsApp y te respondemos.</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-arto transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
