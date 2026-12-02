import { useState, type ImgHTMLAttributes } from 'react'
import { StockTag } from './ui'

/**
 * Muestra una foto real del local (carpeta public/fotos). Si ese archivo todavía
 * no existe, usa una imagen de stock y la marca como "Imagen referencial",
 * para no hacer pasar fotos de otros lugares como si fueran de Arto.
 */
export function Photo({
  real,
  fallback,
  fallbackAlt = 'Imagen referencial',
  onFallback,
  badge = true,
  className = '',
  alt,
  ...img
}: {
  real: string
  fallback: string
  fallbackAlt?: string
  onFallback?: () => void
  badge?: boolean
} & ImgHTMLAttributes<HTMLImageElement>) {
  const [useFallback, setUseFallback] = useState(false)
  // Respeta la ruta base del sitio (GitHub Pages lo sirve bajo /pagina_lubricentro/)
  const realSrc = real.startsWith('/') ? `${import.meta.env.BASE_URL}${real.slice(1)}` : real
  return (
    <>
      <img
        {...img}
        src={useFallback ? fallback : realSrc}
        alt={useFallback ? fallbackAlt : alt}
        onError={() => {
          if (useFallback) return
          setUseFallback(true)
          onFallback?.()
        }}
        className={className}
      />
      {useFallback && badge && (
        <StockTag className="left-3 top-3" />
      )}
    </>
  )
}
