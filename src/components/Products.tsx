import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { STOCK, WA_MESSAGES, unsplash, waLink } from '../data/site'
import { Reveal, StockTag, WhatsAppIcon } from './ui'

type Category = { title: string; text: string; img: string; alt: string; query: string; brands?: string }

/** Categorías observadas en fotografías públicas del local. */
const CATEGORIES: Category[] = [
  {
    title: 'Aceites y lubricantes',
    text: 'Para auto, camioneta y vehículos de trabajo.',
    brands: 'Liqui Moly · Mobil · Total · Valvoline',
    img: STOCK.oils,
    alt: 'Imagen referencial: góndola con aceites de motor',
    query: 'aceite de motor',
  },
  {
    title: 'Filtros',
    text: 'Filtros para mantención.',
    brands: 'Incluida la línea MANN-FILTER',
    img: STOCK.filters,
    alt: 'Imagen referencial: instalación de un filtro de aceite',
    query: 'un filtro',
  },
  {
    title: 'Refrigerantes y fluidos',
    text: 'Refrigerantes y anticongelantes en distintos formatos.',
    img: STOCK.fluids,
    alt: 'Imagen referencial: detalle de un motor',
    query: 'refrigerante',
  },
  {
    title: 'Neumáticos',
    text: 'En exhibición en el local.',
    img: STOCK.tires,
    alt: 'Imagen referencial: neumático con llanta de aleación',
    query: 'neumáticos',
  },
  {
    title: 'Repuestos y accesorios',
    text: 'Piezas de mantención, iluminación y accesorios.',
    img: STOCK.parts,
    alt: 'Imagen referencial: focos y micas para vehículos',
    query: 'un repuesto',
  },
  {
    title: 'Herramientas',
    text: 'Para el auto y el taller.',
    img: STOCK.tools,
    alt: 'Imagen referencial: cajón con herramientas',
    query: 'herramientas',
  },
]

const productMsg = (q: string) =>
  `Hola, quisiera consultar por disponibilidad de ${q}.${q === 'herramientas' ? '' : ' Mi vehículo es: '}`

export function Products() {
  const [active, setActive] = useState(0)
  const current = CATEGORIES[active]

  return (
    <section id="productos" className="ribbed relative overflow-hidden bg-navy-900 py-20 text-white md:py-28 lg:py-32">
      <div className="container-x">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[2.75rem] sm:text-[3.75rem] lg:col-span-7 lg:text-[4.75rem]">
            Las marcas que conoces, en un solo mostrador.
          </h2>
          <div className="lg:col-span-4 lg:col-start-9 lg:pb-2">
            <p className="text-[1.0625rem] leading-relaxed text-white/70">
              No vendemos en línea: escríbenos y te confirmamos disponibilidad y precio.
            </p>
            <a
              href={waLink(WA_MESSAGES.product)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-line-light mt-5 max-sm:w-full"
            >
              <WhatsAppIcon className="h-4 w-4" /> Consultar disponibilidad
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Vitrina: muestra la categoría activa del listado */}
          <Reveal className="hidden lg:col-span-6 lg:block">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/3] overflow-hidden bg-navy-950 lg:aspect-[4/5]">
                {CATEGORIES.map((c, i) => (
                  <img
                    key={c.title}
                    src={unsplash(c.img, 900, 1125)}
                    srcSet={`${unsplash(c.img, 600, 750)} 600w, ${unsplash(c.img, 900, 1125)} 900w, ${unsplash(c.img, 1200, 1500)} 1200w`}
                    sizes="(min-width:1024px) 42vw, 100vw"
                    alt={i === active ? c.alt : ''}
                    aria-hidden={i === active ? undefined : true}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)] ${
                      i === active ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                    }`}
                  />
                ))}
                <span className="label absolute left-3 top-3 bg-navy-950/70 px-2 py-1 !text-[0.5625rem] text-white/85 backdrop-blur-sm">
                  Imagen referencial
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-6" aria-live="polite">
                <div>
                  <p className="display text-[2rem] uppercase">{current.title}</p>
                  {current.brands && <p className="mt-1 text-[0.9375rem] font-medium text-safety">{current.brands}</p>}
                </div>
                <span className="label tnum shrink-0 pt-2 text-white/45">
                  {String(active + 1).padStart(2, '0')} / {String(CATEGORIES.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Listado de categorías: cada fila abre la consulta por WhatsApp */}
          <Reveal className="lg:col-span-6" delay={100}>
            <ul className="lg:border-t lg:border-white/15">
              {CATEGORIES.map((c, i) => (
                <li key={c.title} className="border-b border-white/15">
                  <a
                    href={waLink(productMsg(c.query))}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-label={`Consultar disponibilidad de ${c.title} por WhatsApp`}
                    className={`group -mx-2 grid items-center gap-x-4 px-2 py-4 transition-colors active:bg-white/5 lg:mx-0 lg:grid-cols-[1fr_auto] lg:gap-x-6 lg:px-0 lg:py-7 lg:active:bg-transparent ${
                      i === 0 ? 'grid-cols-[1fr_auto] pt-2' : 'grid-cols-[4.5rem_1fr_auto]'
                    }`}
                  >
                    {/* En el teléfono no hay hover: cada fila lleva su propia foto */}
                    {i === 0 ? (
                      <span className="relative col-span-2 mb-4 block aspect-[16/10] overflow-hidden bg-navy-950 lg:hidden">
                        <img
                          src={unsplash(c.img, 800, 500)}
                          srcSet={`${unsplash(c.img, 600, 375)} 600w, ${unsplash(c.img, 1000, 625)} 1000w`}
                          sizes="100vw"
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                        <StockTag className="left-2 top-2" />
                      </span>
                    ) : (
                      <span className="block aspect-square overflow-hidden bg-navy-950 lg:hidden">
                        <img
                          src={unsplash(c.img, 160, 160)}
                          srcSet={`${unsplash(c.img, 160, 160)} 1x, ${unsplash(c.img, 240, 240)} 2x`}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </span>
                    )}
                    <span className="min-w-0">
                      <span
                        className={`display block uppercase transition-colors duration-300 sm:text-[2.5rem] lg:text-[2.75rem] ${
                          i === 0 ? 'text-[2.125rem]' : 'text-[1.625rem]'
                        } ${i === active ? 'text-white' : 'text-white lg:text-white/45 lg:group-hover:text-white'}`}
                      >
                        {c.title}
                      </span>
                      <span className="mt-1 block text-[0.875rem] leading-snug text-white/60 sm:text-[0.9375rem] lg:mt-1.5">
                        {c.text}
                        {c.brands && <span className="text-white/80"> {c.brands}.</span>}
                      </span>
                    </span>
                    <span
                      className={`grid h-11 w-11 place-items-center transition-colors duration-300 lg:border ${
                        i === active ? 'lg:border-arto lg:bg-arto text-white' : 'lg:border-white/25 text-white/75'
                      }`}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.8125rem] text-white/45">
              Marcas observadas en el local; imágenes referenciales. Consulta por otras marcas o productos específicos.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
