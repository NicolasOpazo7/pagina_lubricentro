# Lubricentro Arto — sistema visual

## Idea
La página está hecha con los materiales de la fachada real del local: el revestimiento metálico acanalado azul marino, el rojo del letrero y las líneas amarillas de seguridad pintadas en el piso. Debe sentirse como un local automotriz de San Clemente, no como una plantilla ni como una startup.

## Logo
Logotipo oficial en `public/logo/`: `arto-logo-light.webp` (letras blancas, fondos oscuros: header y footer) y `arto-logo.webp` (original, fondos claros). Favicon e ícono de inicio del celular generados desde el logo.

## Color (cada uno tiene una función)
| Token | Valor | Uso |
|---|---|---|
| `navy-900` / `navy-950` | `#0B1424` / `#060B15` | Campos grandes (hero, productos, ubicación), texto principal sobre claro |
| `arto` | `#E3242B` | Acción principal (WhatsApp, cómo llegar) y acento de titular. Nunca decorativo |
| `safety` | `#F5C518` | Solo marcas de piso: línea del recorrido, "hoy" en el horario, estrellas, selección de texto |
| `concrete` | `#E9EBEE` | Fondo claro de Servicios y Galería |
| `ink-soft` | `#3C4658` | Texto secundario sobre claro |
| `steel` | `#93A0B4` | Rótulos sobre azul marino |

## Tipografía
Una sola familia: **Archivo** variable (peso 100–900, ancho 62–125 %).
- `.display`: ancho 70 %, peso 800, interlineado 0.9. Titulares, como rotulación de letrero.
- Texto: ancho 100 %, peso 400–600.
- `.label`: ancho 120 %, 11 px, mayúsculas espaciadas. Solo para datos (rótulos de ficha, placa, horario), nunca como "eyebrow" sobre un titular.
- Cifras con `.tnum` (horarios, teléfono, kilometraje).

## Forma
- Esquinas casi rectas (2 px). Sin tarjetas redondeadas.
- Separadores de 1 px; filas en lugar de tarjetas iguales.
- Sombras solo en objetos que "flotan": la placa 1994 y la etiqueta de próximo cambio.
- `.ribbed`: textura acanalada del revestimiento, solo sobre azul marino.
- `.floor-line`: línea amarilla discontinua de piso.

## Composición por sección
- **Hero**: la frase es la protagonista ("Tu regalón pide aceite. Aquí lo regaloneamos."), escalada con unidades de contenedor (`cqi`) para no cortarse a ningún ancho. La foto queda secundaria, con la placa "1994" y el estado abierto/cerrado en vivo.
- **Servicios**: tablero azul marino agrupado (Mantención / Frenos / Neumáticos y dirección) con consulta por WhatsApp en cada servicio; recorrido de 3 pasos unido por la línea de piso; foto del elevador y etiqueta interactiva de "próximo cambio".
- **Productos**: vitrina que cambia de foto al recorrer el listado de categorías.
- **Nosotros**: titular editorial + ficha técnica del local.
- **Galería**: mosaico asimétrico de 5 fotos con visor.
- **Opiniones**: nota grande y citas tipográficas, sin tarjetas.
- **Ubicación**: la dirección es el titular; horario con el día de hoy marcado; mapa grande.

## Movimiento
CSS + IntersectionObserver, sin librerías. Curva `--ease-out-expo` (`cubic-bezier(0.16,1,0.3,1)`).
- Entrada del hero: la foto se descubre (clip-path) y el titular sube línea por línea (≈1 s en total).
- Parallax muy leve de la foto del hero con `animation-timeline` (solo escritorio y navegadores que lo soportan).
- Aparición suave de bloques principales al hacer scroll (no elemento por elemento).
- La línea amarilla del recorrido se pinta al entrar en pantalla.
- Cambio de número en la etiqueta de kilometraje; fundido de fotos en la vitrina de productos.
- Todo se desactiva con `prefers-reduced-motion`.

## Teléfono (la mayoría de las visitas)
- **Barra de acciones fija** (`MobileActionBar`): Llamar · Cómo llegar · WhatsApp, al alcance del pulgar. Aparece cuando el botón del hero sale de pantalla y se oculta en Ubicación, que ya tiene esas acciones. Respeta `safe-area-inset-bottom`. En escritorio la reemplaza el botón flotante de WhatsApp.
- **Hero**: el botón de WhatsApp queda visible sin hacer scroll incluso en un iPhone SE (375 × 667). Placa 1994 horizontal y compacta.
- **Header**: botón de llamada directa; el menú muestra si el local está abierto y la dirección.
- **Servicios**: la línea amarilla corre en vertical entre los pasos; la etiqueta de próximo cambio va antes de la foto.
- **Productos**: sin hover en el teléfono, así que cada fila lleva su foto (aceites, destacada en grande).
- **Galería**: carrusel deslizable con la foto siguiente asomándose; mosaico desde 1024 px.
- **Ubicación**: horarios en dos líneas legibles y mapa a todo el ancho.
- Zonas táctiles de al menos 44 px en todos los enlaces y botones.
