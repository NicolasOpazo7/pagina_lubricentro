/**
 * Datos del negocio verificados en Google Maps (02-12-2026).
 * Si algo cambia (horario, teléfono, calificación), se actualiza solo aquí.
 */

export const BUSINESS = {
  name: 'Lubricentro Arto',
  fullName: 'Lubricentro Arto | Repuestos & Serviteca',
  tagline: 'Repuestos & Serviteca',
  street: 'Av. Huamachuco 1994',
  city: 'San Clemente',
  region: 'Región del Maule',
  postalCode: '3520000',
  phoneDisplay: '+56 9 3439 1113',
  phoneHref: 'tel:+56934391113',
  whatsappNumber: '56934391113',
  lat: -35.5277148,
  lng: -71.5030698,
  rating: 4.3,
  reviewCount: 91,
  ratingDate: 'diciembre 2026',
  ratingBreakdown: [
    { stars: 5, count: 58 },
    { stars: 4, count: 17 },
    { stars: 3, count: 5 },
    { stars: 2, count: 3 },
    { stars: 1, count: 8 },
  ],
} as const

const PLACE_QUERY = encodeURIComponent(
  'Lubricentro Arto Repuestos & Serviteca, Av. Huamachuco 1994, San Clemente',
)

export const LINKS = {
  maps: 'https://www.google.com/maps?cid=12948816198655482709',
  reviews: 'https://www.google.com/maps?cid=12948816198655482709',
  directions: `https://www.google.com/maps/dir/?api=1&destination=${PLACE_QUERY}`,
  mapEmbed: `https://www.google.com/maps?q=${PLACE_QUERY}&z=16&output=embed`,
}

/** Mensajes predefinidos de WhatsApp, uno por contexto. */
export const WA_MESSAGES = {
  general: 'Hola, quisiera conocer los servicios que ofrecen.',
  oilChange: 'Hola, quisiera consultar por un cambio de aceite.',
  product: 'Hola, quisiera consultar por disponibilidad de un producto.',
  parts: 'Hola, estoy buscando un repuesto. ¿Me pueden ayudar?',
  otherService: 'Hola, quisiera saber si realizan el siguiente servicio: ',
  visit: 'Hola, quisiera ir al local. ¿Me confirman si están atendiendo hoy?',
} as const

export function waLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/** Horario por día (0 = domingo). Rangos en minutos desde medianoche. */
type Range = [number, number]
const h = (hh: number, mm = 0) => hh * 60 + mm

export const SCHEDULE: Record<number, Range[]> = {
  0: [],
  1: [[h(8, 30), h(13)], [h(14), h(18, 10)]],
  2: [[h(8, 30), h(13)], [h(14), h(18, 10)]],
  3: [[h(8, 30), h(13)], [h(14), h(18, 10)]],
  4: [[h(8, 30), h(13)], [h(14), h(18, 10)]],
  5: [[h(8, 30), h(13)], [h(14), h(18, 10)]],
  6: [[h(9), h(13)]],
}

export const HOURS_TABLE = [
  { label: 'Lunes a viernes', days: [1, 2, 3, 4, 5], value: '08:30 – 13:00 · 14:00 – 18:10' },
  { label: 'Sábado', days: [6], value: '09:00 – 13:00' },
  { label: 'Domingo', days: [0], value: 'Cerrado' },
]

export const NAV = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'productos', label: 'Productos' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'ubicacion', label: 'Ubicación' },
] as const

/** Marcas observadas en fotografías públicas del local. */
export const BRANDS = ['Liqui Moly', 'Mobil', 'Total', 'Valvoline', 'MANN-FILTER'] as const

/** Fotografías de stock (Unsplash, licencia libre), solo de apoyo visual. */
export const unsplash = (id: string, w = 900, hgt?: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=70&w=${w}${hgt ? `&h=${hgt}` : ''}`

/**
 * Fotografías de stock elegidas para cada uso (cada una aparece una sola vez).
 * Se descartaron imágenes con marcas que el local no vende.
 */
export const STOCK = {
  hero: 'photo-1487754180451-c456f719a1fc', // aceite vertido en el motor
  lift: 'photo-1723099971299-3789db53604c', // auto sobre elevador
  about: 'photo-1727893304219-063d142ce6f3', // auto con el capó abierto en taller
  oils: 'photo-1590227763209-821c686b932f', // góndola de aceites
  filters: 'photo-1795575634736-2e9e638102d7', // instalación de filtro
  fluids: 'photo-1486262715619-67b85e0b08d3', // detalle de motor
  tires: 'photo-1760836395760-9831facb4754', // neumático con llanta
  parts: 'photo-1777213003360-0419fd2fbfdf', // focos y micas en cajas
  tools: 'photo-1530124566582-a618bc2615dc', // cajón de herramientas
} as const
