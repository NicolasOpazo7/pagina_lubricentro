import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react'
import { unsplash } from '../data/site'
import { Photo } from './Photo'
import { Reveal } from './ui'

/**
 * Para usar las fotos reales, guárdalas en public/fotos/ con estos nombres.
 * Mientras no existan, se muestra una imagen referencial con su etiqueta.
 * (fachada.jpg se usa en "Nosotros", por eso no se repite aquí.)
 */
const ITEMS = [
  { real: '/fotos/zona-servicio.jpg', stock: 'photo-1615906655593-ad0386982a0f', caption: 'Zona de servicio', area: 'lg:col-[1/8] lg:row-[1/3]' },
  { real: '/fotos/aceites.jpg', stock: 'photo-1595134149211-338247f2c84a', caption: 'Aceites y lubricantes', area: 'lg:col-[8/13] lg:row-[1/2]' },
  { real: '/fotos/interior.jpg', stock: 'photo-1767341372150-b9521fec39a3', caption: 'Interior del local', area: 'lg:col-[8/13] lg:row-[2/3]' },
  { real: '/fotos/neumaticos.jpg', stock: 'photo-1578844251758-2f71da64c96f', caption: 'Neumáticos', area: 'lg:col-[1/5] lg:row-[3/4]' },
  { real: '/fotos/sala-espera.jpg', stock: 'photo-1632405862117-236585cfb757', caption: 'Sala de espera', area: 'lg:col-[5/13] lg:row-[3/4]' },
]

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  // Índices cuya foto real aún no existe: no se rotulan como si fueran del local
  const [stock, setStock] = useState<Set<number>>(new Set())
  const markStock = useCallback((i: number) => setStock((s) => new Set(s).add(i)), [])
  const caption = (i: number) => (stock.has(i) ? 'Imagen referencial' : ITEMS[i].caption)
  const close = useCallback(() => setIndex(null), [])
  const move = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + ITEMS.length) % ITEMS.length)), [])

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, close, move])

  return (
    <section id="galeria" className="bg-concrete py-20 md:py-28">
      <div className="container-x">
        <Reveal className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <h2 className="display text-[2.75rem] sm:text-[3.75rem] lg:text-[4.75rem]">El local</h2>
          {stock.size > 0 && (
            <p className="max-w-sm text-[0.9375rem] leading-relaxed text-ink-soft md:text-right">
              Estamos reuniendo fotos propias del local. Mientras tanto, mostramos imágenes referenciales.
            </p>
          )}
        </Reveal>

        {/* Teléfono: carrusel deslizable con la foto siguiente asomándose. Escritorio: mosaico. */}
        <Reveal className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-px-5 px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-12 lg:grid-rows-[repeat(3,15.5rem)] lg:gap-3 lg:overflow-visible lg:px-0">
          {ITEMS.map((item, i) => (
            <button
              key={item.real}
              type="button"
              onClick={() => setIndex(i)}
              className={`group relative aspect-[4/5] w-[80vw] max-w-[22rem] shrink-0 snap-start overflow-hidden bg-navy-900 text-left sm:w-[46vw] sm:max-w-none lg:aspect-auto lg:w-auto ${item.area}`}
              aria-label={`Ampliar foto: ${caption(i)}`}
            >
              <Photo
                real={item.real}
                fallback={unsplash(item.stock, i === 0 ? 1300 : 800)}
                alt={item.caption}
                onFallback={() => markStock(i)}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
              />
              {!stock.has(i) && (
                <span className="absolute bottom-0 left-0 bg-white px-3 py-2 text-[0.8125rem] font-semibold text-navy-900">
                  {item.caption}
                </span>
              )}
              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center bg-white text-navy-900 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>
          ))}
        </Reveal>
        <p className="label mt-4 text-ink-soft lg:hidden" aria-hidden="true">
          Desliza para ver más →
        </p>
      </div>

      {index !== null &&
        createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={caption(index)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/95 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Cerrar"
            autoFocus
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center text-white hover:bg-white/10"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => (e.stopPropagation(), move(-1))}
            aria-label="Foto anterior"
            className="absolute left-2 grid h-11 w-11 place-items-center text-white hover:bg-white/10 sm:left-6"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <figure className="relative max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Photo
              key={index}
              real={ITEMS[index].real}
              fallback={unsplash(ITEMS[index].stock, 1600)}
              alt={ITEMS[index].caption}
              className="max-h-[80vh] w-auto object-contain"
            />
            <figcaption className="label tnum mt-3 text-center text-white/70">
              {caption(index)} · {index + 1}/{ITEMS.length}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => (e.stopPropagation(), move(1))}
            aria-label="Foto siguiente"
            className="absolute right-2 grid h-11 w-11 place-items-center text-white hover:bg-white/10 sm:right-6"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>,
          document.body,
        )}
    </section>
  )
}
