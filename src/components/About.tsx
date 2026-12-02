import { BUSINESS, BRANDS, STOCK, unsplash } from '../data/site'
import { Photo } from './Photo'
import { Reveal } from './ui'

/** Ficha del local: solo datos verificados en Google Maps o en fotos públicas. */
const FACTS = [
  { k: 'Rubro', v: 'Lubricentro, repuestos y serviteca' },
  { k: 'Dirección', v: `${BUSINESS.street}, sobre la Ruta 115-CH` },
  { k: 'En el local', v: 'Mostrador, zona de servicio con elevadores y sala de espera' },
  { k: 'Servicios', v: 'Cambio de aceite y filtros, alineación, balanceo, frenos y revisión de niveles' },
  { k: 'Marcas', v: BRANDS.join(', ') },
  { k: 'Acceso', v: 'Entrada y estacionamiento accesibles en silla de ruedas' },
]

export function About() {
  return (
    <section id="nosotros" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <h2 className="display text-[2.75rem] sm:text-[3.75rem] lg:text-[4.75rem]">
            Una tienda de repuestos con su propia zona de servicio.
          </h2>
          <div className="mt-8 grid gap-6 text-[1.0625rem] leading-relaxed text-ink-soft sm:grid-cols-2 sm:gap-8">
            <p>
              Estamos en {BUSINESS.street}, en la entrada de {BUSINESS.city}. Por aquí pasan quienes viven en la comuna y quienes
              van camino a la cordillera.
            </p>
            <p>
              Te asesoramos en el mostrador y hacemos tu cambio de aceite en el mismo local, sin que tengas que ir a otro lado.
            </p>
          </div>

          <dl className="mt-12 border-t-2 border-navy-900">
            {FACTS.map((f) => (
              <div key={f.k} className="grid gap-1 border-b border-navy-900/12 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="label pt-1 text-ink-soft">{f.k}</dt>
                <dd className="font-medium text-navy-900">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="lg:col-span-5 lg:col-start-8" delay={100}>
          <figure className="relative h-full">
            <div className="relative aspect-[4/5] overflow-hidden bg-navy-900 lg:aspect-auto lg:h-full lg:min-h-[560px]">
              <Photo
                real="/fotos/fachada.jpg"
                fallback={unsplash(STOCK.about, 1000)}
                alt="Fachada de Lubricentro Arto en Av. Huamachuco, San Clemente"
                fallbackAlt="Imagen referencial: vehículo con el capó abierto en un taller"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
