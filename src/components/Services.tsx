import { ArrowUpRight } from 'lucide-react'
import { waLink } from '../data/site'
import { Reveal } from './ui'
import { RoadSimulator } from './RoadSimulator'

/**
 * Servicios principales del local, según la lista entregada por el cliente (03-12-2026).
 * Ver DIAGNOSTICO.md.
 */
type Service = { name: string; text: string; ask: string }
type Group = { title: string; services: Service[] }

const GROUPS: Group[] = [
  {
    title: 'Neumáticos',
    services: [
      { name: 'Venta de neumáticos', text: 'Para automóviles, camionetas y vehículos de trabajo.', ask: 'neumáticos' },
      { name: 'Alineación', text: 'Corrección de la geometría de la dirección para un manejo estable.', ask: 'alineación' },
      { name: 'Balanceo', text: 'Elimina vibraciones y reduce el desgaste irregular de los neumáticos.', ask: 'balanceo' },
    ],
  },
  {
    title: 'Taller',
    services: [
      { name: 'Mecánica general', text: 'Mantención y reparación de frenos, suspensión y otros sistemas del vehículo.', ask: 'un trabajo de mecánica general' },
      { name: 'Carga de aire acondicionado', text: 'Carga de gas para el sistema de aire acondicionado del vehículo.', ask: 'carga de aire acondicionado' },
    ],
  },
  {
    title: 'Mostrador',
    services: [
      { name: 'Lubricantes', text: 'Aceites de motor de marcas reconocidas, con servicio de cambio.', ask: 'lubricantes y cambio de aceite' },
      { name: 'Aceites hidráulicos', text: 'Para maquinaria y equipos con sistemas hidráulicos.', ask: 'aceites hidráulicos' },
      { name: 'Repuestos multimarca', text: 'Piezas para distintas marcas y modelos de vehículos.', ask: 'un repuesto' },
    ],
  },
]

const serviceMsg = (ask: string) => `Hola, quisiera consultar por ${ask}. Mi vehículo es: `

/** La secuencia es el recorrido real del cliente dentro del local. */
const STEPS = [
  { n: '1', title: 'Nos cuentas qué necesitas', text: 'En el mostrador te asesoramos con el aceite, los filtros o el repuesto.' },
  { n: '2', title: 'Lo atendemos en el elevador', text: 'Hacemos el trabajo en nuestra zona de servicio, en el mismo local.' },
  { n: '3', title: 'Esperas cómodo', text: 'Mientras tanto, te quedas en la sala de espera.' },
]

export function Services() {
  return (
    <section id="servicios" className="bg-concrete py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[2.75rem] sm:text-[3.75rem] lg:col-span-8 lg:text-[4.75rem]">
            Todo lo que tu auto necesita.
          </h2>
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

        {/* Novedad: simulador de carretera */}
        <div className="mt-14 md:mt-24">
          <RoadSimulator />
        </div>

      </div>
    </section>
  )
}
