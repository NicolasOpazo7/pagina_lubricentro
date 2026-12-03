import { Suspense, lazy, useCallback, useState } from 'react'
import { Activity, Ear, Gauge } from 'lucide-react'
import { waLink } from '../data/site'
import { Reveal, WhatsAppIcon } from './ui'

// Three.js se carga aparte, solo cuando se llega a esta sección del código
const Simulator3D = lazy(() => import('./Simulator3D'))

const hasWebGL = () => {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Respaldo 2D (SVG) si el navegador no tiene WebGL.
 * Ilustración animada del simulador de carretera (detector de ruidos de chasis).
 * El vehículo queda en el elevador con cada rueda apoyada en un cabezal. Los cabezales
 * suben y bajan como si el auto pasara por baches, y el mecánico escucha de dónde viene
 * el ruido. Las animaciones son CSS puro (clases .sim-*) y corren en bucle.
 */
function SimulatorIllustration() {
  // Cada eje tiene la rueda, el amortiguador y el cabezal que la empuja
  const axle = (x: number, cls: string) => (
    <g>
      {/* Base del cabezal: fija al piso */}
      <rect x={x - 52} y={372} width={104} height={58} rx={3} fill="#e3242b" />
      <rect x={x - 52} y={372} width={104} height={8} fill="#b91c22" />
      <rect x={x - 34} y={392} width={44} height={22} rx={2} fill="#0b1424" />
      <rect x={x - 30} y={396} width={36} height={14} fill="#1b2a45" className="sim-screen" />
      <circle cx={x + 26} cy={403} r={5} fill="#f5c518" />
      <rect x={x - 46} y={426} width={14} height={6} fill="#060b15" />
      <rect x={x + 32} y={426} width={14} height={6} fill="#060b15" />

      {/* Parte móvil: vástago, plato, rueda */}
      <g className={cls}>
        <rect x={x - 7} y={350} width={14} height={30} fill="#93a0b4" />
        <rect x={x - 46} y={342} width={92} height={10} rx={2} fill="#2a3b5a" />
        <rect x={x - 46} y={342} width={92} height={3} fill="#93a0b4" />
        {/* Neumático */}
        <circle cx={x} cy={298} r={44} fill="#0d0f13" />
        <circle cx={x} cy={298} r={44} fill="none" stroke="#1c2230" strokeWidth={6} strokeDasharray="5 6" />
        <circle cx={x} cy={298} r={27} fill="#93a0b4" />
        <circle cx={x} cy={298} r={21} fill="#2a3b5a" />
        {[0, 72, 144, 216, 288].map((a) => (
          <rect key={a} x={x - 2.5} y={279} width={5} height={14} rx={1} fill="#93a0b4" transform={`rotate(${a} ${x} 298)`} />
        ))}
        <circle cx={x} cy={298} r={6} fill="#e3242b" />
      </g>

      {/* Amortiguador: se comprime al subir la rueda */}
      <g className={`${cls}-spring`}>
        <rect x={x - 4} y={236} width={8} height={62} fill="#93a0b4" />
        <path
          d={`M${x - 11} 244 l22 6 l-22 6 l22 6 l-22 6 l22 6 l-22 6 l22 6`}
          fill="none"
          stroke="#f5c518"
          strokeWidth={4}
          strokeLinejoin="round"
        />
      </g>
    </g>
  )

  return (
    <svg viewBox="0 0 640 480" role="img" aria-labelledby="sim-title sim-desc" className="h-full w-full">
      <title id="sim-title">Ilustración del simulador de carretera en funcionamiento</title>
      <desc id="sim-desc">
        Un vehículo sobre el elevador con sus ruedas apoyadas en cabezales rojos que suben y bajan simulando los baches del camino.
      </desc>

      <defs>
        <linearGradient id="sim-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b4c6b" />
          <stop offset="1" stopColor="#1b2a45" />
        </linearGradient>
        <linearGradient id="sim-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#93a0b4" stopOpacity="0.55" />
          <stop offset="1" stopColor="#93a0b4" stopOpacity="0.15" />
        </linearGradient>
        <clipPath id="sim-scope">
          <rect x="24" y="24" width="196" height="74" />
        </clipPath>
      </defs>

      {/* Piso y línea de seguridad */}
      <rect x="0" y="430" width="640" height="50" fill="#0b1424" />
      <line x1="0" y1="432" x2="640" y2="432" stroke="#f5c518" strokeWidth="4" strokeDasharray="22 12" />

      {/* Columnas del elevador */}
      <rect x="18" y="120" width="22" height="312" fill="#1b2a45" />
      <rect x="600" y="120" width="22" height="312" fill="#1b2a45" />
      <rect x="18" y="120" width="22" height="6" fill="#f5c518" />
      <rect x="600" y="120" width="22" height="6" fill="#f5c518" />

      {/* Carrocería: queda firme en los brazos del elevador, solo tirita un poco */}
      <g className="sim-body">
        <rect x="40" y="248" width="120" height="8" fill="#2a3b5a" />
        <rect x="480" y="248" width="120" height="8" fill="#2a3b5a" />
        <path
          d="M78 248 L78 206 Q80 190 104 186 L188 176 L248 128 Q262 118 290 118 L430 118 Q456 118 472 132 L520 176 L560 184 Q584 190 586 210 L586 248 Z"
          fill="url(#sim-body)"
        />
        <path d="M262 176 L296 134 L360 134 L360 176 Z" fill="url(#sim-glass)" />
        <path d="M372 176 L372 134 L432 134 Q446 134 456 146 L478 176 Z" fill="url(#sim-glass)" />
        <rect x="78" y="214" width="508" height="4" fill="#e3242b" />
        <rect x="560" y="196" width="22" height="10" rx="2" fill="#f5c518" />
        <rect x="80" y="200" width="18" height="10" rx="2" fill="#e3242b" />
        <path d="M126 248 a54 54 0 0 1 108 0 Z M406 248 a54 54 0 0 1 108 0 Z" fill="#060b15" />
      </g>

      {axle(180, 'sim-front')}
      {axle(460, 'sim-rear')}

      {/* Ondas de ruido detectado en la suspensión delantera */}
      <g className="sim-noise" fill="none" stroke="#f5c518" strokeWidth="3" strokeLinecap="round">
        <path d="M232 238 q10 12 0 24" />
        <path d="M246 230 q16 20 0 40" />
        <path d="M260 222 q22 28 0 56" />
      </g>

      {/* Monitor: perfil del camino que se está simulando */}
      <g>
        <rect x="16" y="16" width="212" height="112" rx="4" fill="#060b15" stroke="#2a3b5a" />
        <g clipPath="url(#sim-scope)">
          <path
            className="sim-wave"
            d="M24 70 h20 l6 -18 l6 18 h18 l4 -8 l4 8 h28 l8 -26 l8 26 h16 l4 -10 l4 10 h22 h20 l6 -18 l6 18 h18 l4 -8 l4 8 h28 l8 -26 l8 26 h16 l4 -10 l4 10 h22 h20 l6 -18 l6 18 h18 l4 -8 l4 8 h28 l8 -26 l8 26 h16 l4 -10 l4 10 h22"
            fill="none"
            stroke="#f5c518"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>
        <text x="24" y="118" fill="#93a0b4" fontSize="11" fontWeight="600" letterSpacing="1.5">
          PERFIL DEL CAMINO
        </text>
        <circle cx="210" cy="114" r="4" fill="#e3242b" className="sim-rec" />
      </g>
    </svg>
  )
}

const POINTS = [
  { icon: Activity, text: 'Reproduce baches y caminos irregulares con el auto detenido en el elevador.' },
  { icon: Ear, text: 'Ubica golpeteos, crujidos y vibraciones de la suspensión, la dirección o el chasis.' },
  { icon: Gauge, text: 'Un diagnóstico más preciso antes de cambiar piezas.' },
]

const SIM_MSG =
  'Hola, quiero saber cuándo llega el simulador de carretera. Mi vehículo tiene un ruido en: '

export function RoadSimulator() {
  const [use3D, setUse3D] = useState(hasWebGL)
  const fallback = useCallback(() => setUse3D(false), [])

  return (
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Reveal className="relative lg:col-span-7">
        {use3D ? (
          <div className="relative aspect-[4/3] w-full">
            <Suspense fallback={null}>
              <Simulator3D onError={fallback} />
            </Suspense>
          </div>
        ) : (
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900 p-2 sm:p-4">
            <div className="ribbed absolute inset-0" aria-hidden="true" />
            <div className="relative h-full w-full">
              <SimulatorIllustration />
            </div>
          </div>
        )}
      </Reveal>

      <Reveal delay={80} className="lg:col-span-5">
        <p className="label inline-flex items-center gap-2 bg-arto px-2.5 py-1.5 text-white">
          <span className="relative flex h-2 w-2">
            <span className="sim-ping absolute inline-flex h-full w-full rounded-full bg-white" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
          </span>
          Próximamente en Arto
        </p>

        <h3 className="display mt-4 text-[2.75rem] uppercase sm:text-[3.5rem] lg:text-[3.75rem]">
          Simulador de carretera
        </h3>
        <p className="mt-2 text-[1.0625rem] font-semibold text-arto">El único en la zona.</p>

        <p className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-ink-soft">
          ¿Tu auto suena en los baches y nadie encuentra el ruido? Este equipo mueve cada rueda simulando carretera,
          para dar con el origen sin adivinar.
        </p>

        <ul className="mt-6 space-y-3.5">
          {POINTS.map(({ icon: Icon, text }) => (
            <li key={text} className="flex gap-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center bg-navy-900 text-safety">
                <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={2} />
              </span>
              <span className="pt-1.5 text-[0.9375rem] leading-snug text-navy-900">{text}</span>
            </li>
          ))}
        </ul>

        <a
          href={waLink(SIM_MSG)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-8 w-full sm:w-auto"
        >
          <WhatsAppIcon className="h-4 w-4" /> Avísame cuando llegue
        </a>
      </Reveal>
    </div>
  )
}
