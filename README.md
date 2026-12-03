# Lubricentro Arto — sitio web

Landing page para **Lubricentro Arto | Repuestos & Serviteca** (Av. Huamachuco 1994, San Clemente).
Stack: React 18 + Vite 6 + TypeScript + Tailwind CSS 4 + Lucide. Sin backend.
Tipografía: Archivo variable (pesos y anchos) autoalojada con Fontsource. Sistema visual descrito en [DESIGN.md](DESIGN.md).

La investigación previa y los datos pendientes de confirmar están en [DIAGNOSTICO.md](DIAGNOSTICO.md).

## Uso

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # genera /dist para publicar en cualquier hosting estático
```

> Vite 6 se eligió porque funciona con Node 22.8. Vite 7 o superior exige Node 22.12 o más.

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Teléfono, dirección, horario, calificación, mensajes de WhatsApp | `src/data/site.ts` |
| Servicios (tablero `GROUPS`), recorrido y etiqueta de próximo cambio | `src/components/Services.tsx` |
| Fotos de stock (una por uso) | `STOCK` en `src/data/site.ts` |
| Categorías de productos | `src/components/Products.tsx` |
| Reseñas (solo reales, verificadas en Google) | `src/components/Reviews.tsx` |
| SEO, Open Graph y datos estructurados | `index.html` |

## Fotos reales del local

Las fotos reales están en `public/fotos/` (tomadas del Instagram del local, agosto de 2020, ampliadas 1,5× y con más nitidez). Cada una tiene una versión `-800.jpg` para pantallas chicas:

- `zona-servicio.jpg` → portada (hero) y galería
- `serviteca.jpg` → galería
- `montaje-balanceo.jpg` → galería
- `tienda-repuestos.jpg` → galería

Las categorías de Productos siguen con imágenes de stock (Unsplash) rotuladas "Imagen referencial"; se cambian en `STOCK` (`src/data/site.ts`) o agregando `real` a la categoría en `Products.tsx`.

Recomendación: JPG de unos 1600 px de ancho y menos de 300 KB cada uno.

## Pendientes

- Logotipo: si el dueño tiene el archivo vectorial (SVG), reemplazar `public/logo/*.webp`.
- Dominio definitivo: agregar `canonical` y `og:url` en `index.html`.
- Redes sociales oficiales: no se encontró ninguna. Si existen, agregarlas al footer.
- Confirmar con el dueño cambio de filtros y revisión de niveles, y los servicios dudosos (baterías, instalación de neumáticos, asistencia en ruta). El detalle está en `DIAGNOSTICO.md`.
