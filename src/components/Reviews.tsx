import { ArrowUpRight, Star } from 'lucide-react'
import { BUSINESS, LINKS } from '../data/site'
import { Reveal } from './ui'

/**
 * Reseñas públicas reales de Google Maps, citadas de forma textual
 * (solo se corrigieron tildes y errores de tipeo evidentes; […] marca texto omitido).
 * Antes de agregar más, verifícalas en la ficha de Google.
 */
const REVIEWS = [
  {
    author: 'Gonzalo',
    meta: 'Local Guide en Google',
    text: 'A pesar de la gran concurrencia de clientes, el tiempo de espera es bastante corto […]. El servicio es muy limpio y está todo ordenado. Tienen sala de espera muy cómoda […]',
  },
  {
    author: 'Nicolas Rivas',
    meta: 'Reseña en Google',
    text: 'Excelente atención, un excelente precio.',
  },
]

const fmt = (n: number) => n.toString().replace('.', ',')

function Stars({ value, className = 'h-4 w-4' }: { value: number; className?: string }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${fmt(value)} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="relative">
          <Star className={`${className} text-concrete-dark`} fill="currentColor" strokeWidth={0} />
          <span className="absolute inset-0 overflow-hidden" style={{ width: `${Math.max(0, Math.min(1, value - i + 1)) * 100}%` }}>
            <Star className={`${className} text-safety`} fill="currentColor" strokeWidth={0} />
          </span>
        </span>
      ))}
    </span>
  )
}

export function Reviews() {
  const max = Math.max(...BUSINESS.ratingBreakdown.map((r) => r.count))
  return (
    <section id="opiniones" className="border-t border-concrete-dark bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <h2 className="display text-[2.75rem] sm:text-[3.75rem] lg:text-[4rem]">Lo que dicen en Google</h2>

          <div className="mt-10 flex items-end gap-4">
            <span className="display tnum text-[6rem] leading-[0.78] text-navy-900">{fmt(BUSINESS.rating)}</span>
            <div className="pb-1">
              <Stars value={BUSINESS.rating} className="h-5 w-5" />
              <p className="mt-1.5 text-[0.875rem] text-ink-soft">{BUSINESS.reviewCount} opiniones</p>
            </div>
          </div>

          <ul className="mt-8 max-w-xs space-y-2" aria-label="Distribución de calificaciones">
            {BUSINESS.ratingBreakdown.map(({ stars, count }) => (
              <li key={stars} className="tnum flex items-center gap-3 text-[0.8125rem] text-ink-soft">
                <span className="w-8">{stars} ★</span>
                <span className="h-1 flex-1 bg-concrete">
                  <span className="block h-full bg-navy-900" style={{ width: `${(count / max) * 100}%` }} />
                </span>
                <span className="w-6 text-right">{count}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.75rem] text-ink-soft/80">Datos de Google Maps a {BUSINESS.ratingDate}.</p>

          <a href={LINKS.reviews} target="_blank" rel="noopener noreferrer" className="link-arrow mt-6 min-h-12 text-navy-900">
            Leer todas las reseñas <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>

        <div className="lg:col-span-7 lg:col-start-6">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.author} delay={i * 80} className={i > 0 ? 'mt-12 border-t border-navy-900/12 pt-12' : ''}>
              <figure>
                <blockquote
                  className={`font-medium leading-[1.3] tracking-[-0.01em] text-navy-900 [font-stretch:92%] ${
                    i === 0 ? 'text-[1.5rem] sm:text-[1.875rem] lg:text-[2.125rem]' : 'text-[1.375rem] sm:text-[1.625rem]'
                  }`}
                >
                  <span aria-hidden="true" className="text-arto">
                    “
                  </span>
                  {r.text}
                  <span aria-hidden="true" className="text-arto">
                    ”
                  </span>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 text-[0.9375rem]">
                  <span className="h-px w-8 bg-arto" aria-hidden="true" />
                  <span className="font-semibold text-navy-900">{r.author}</span>
                  <span className="text-ink-soft">{r.meta}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
