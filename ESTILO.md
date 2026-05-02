# Guía de Estilo — BISSOUX

Referencia de diseño para mantener coherencia visual en todo el proyecto.

---

## Filosofía

El estilo de BISSOUX es **editorial y cinematográfico**: blanco y negro como base absoluta, tipografía serif contrastada con sans-serif mínima, y animaciones de alta fidelidad. No hay colores decorativos. El único acento de color es el azul safiro, usado exclusivamente en elementos de acción (botones CTA, scrollbar hover, selección de texto).

---

## Tipografía

| Rol | Familia | Token | Uso |
|---|---|---|---|
| Serif | Cormorant Garamond | `font-serif` | Títulos, headlines, nombres de perfumes, nav mobile |
| Sans | Inter | `font-sans` | Cuerpo, labels, botones, precios |
| Mono | Inter Mono | `font-mono` | Precios (`.text-price`), datos numéricos |

### Escalas frecuentes

```
Overline / label:   text-[11px] uppercase tracking-[0.2em] → clase .editorial-label
Nav desktop:        text-[12px] uppercase tracking-[0.15em]
Cuerpo chico:       text-[13px] text-sm
Precio:             text-[18px] font-mono font-bold
Headline sección:   text-4xl / text-5xl / text-6xl font-serif leading-tight
Hero backdrop:      texto enorme decorativo (solo visual, aria-hidden)
```

### Letter spacing notable

- Overlines de sección: `tracking-[0.25em]`
- Nav: `tracking-[0.15em]`
- Badges y botones: `tracking-[0.1em]`
- Logo BISSOUX: `tracking-[0.35em]`

---

## Paleta de colores

Definida en `globals.css` dentro del bloque `@theme`.

| Token | Valor | Uso |
|---|---|---|
| `white` | `#FFFFFF` | Fondo base global |
| `black` | `#0A0A0A` | Texto base, botones primarios |
| `gray-dark` | `#1A1A1A` | Hover botón negro |
| `gray-mid` | `#4A4A4A` | Texto secundario, overlines |
| `gray-light` | `#F5F5F5` | Fondos alternativos suaves |
| `border` | `#E8E8E8` | Bordes de tarjetas y separadores |
| `bg-soft` | `#FAFAFA` | Fondo suave de secciones |
| `sapphire` | `#1B3760` | CTA principal, selección, scrollbar |
| `sapphire-mid` | `#2558A8` | Hover del CTA azul |
| `sapphire-subtle` | `#EBF0F8` | Fondos de estado activo suave |

**Regla:** El sapphire solo aparece en botones de compra/CTA, hover del scrollbar, y `selection:bg-sapphire`. Nunca como color decorativo.

---

## Sombras

| Token | Valor | Uso |
|---|---|---|
| `shadow-card` | `0 12px 40px rgba(0,0,0,0.08)` | Tarjetas en reposo |
| `shadow-hover` | `0 20px 60px rgba(0,0,0,0.12)` | Tarjetas al hacer hover |
| `shadow-blue` | `0 20px 60px rgba(27,55,96,0.14)` | Elementos con CTA azul |

---

## Curvas de animación

| Token | Valor | Cuándo usar |
|---|---|---|
| `ease-editorial` | `cubic-bezier(0.25, 1, 0.5, 1)` | Transiciones de layout y color |
| `ease-reveal` | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveals de underline, filtros, overlays |

### Animaciones globales

- **`animate-float`**: sube/baja 18px, 3s infinite alternate. Para imágenes de producto en hero.
- **`fadeInUp`**: opacity 0→1 + translateY 10→0. Para entrada de secciones.
- **`prefers-reduced-motion`**: todas las animaciones se deshabilitan automáticamente.

---

## Layout

- **Ancho máximo:** `max-w-7xl mx-auto px-4` (o `px-4 sm:px-6 lg:px-8` en la navbar)
- **Grid de productos:** `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`
- **Padding de secciones:** `py-16` normal, `py-20` editorial, `py-32` secciones destacadas

---

## Componentes clave

### Navbar (`components/layout/Navbar.tsx`)

- Altura fija: `h-[72px]`, `position: fixed`, `z-50`
- **Scroll = 0:** fondo `bg-black/40 backdrop-blur-md`, texto blanco
- **Scroll > 20px:** fondo blanco sólido, texto negro, borde `border-b border-border`
- Logo: serif `tracking-[0.35em]` + tagline sans `text-[9px]` debajo
- Mobile drawer: pantalla completa negra, links en serif lowercase a 48px

### ProductCard (`components/ui/ProductCard.tsx`)

- Border `border-border`, sin border-radius (estilo cuadrado)
- Hover: `hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)]`
- Imagen: `aspect-square`, `object-contain`, `group-hover:scale-105` en 700ms
- Badge esquina: `ORIGINAL` o `DUPE PREMIUM`, sans bold 9px, borde negro
- Precio: Inter Mono bold 18px
- Botón CTA: fondo negro, texto blanco, full-width, sin border-radius, 11px uppercase

### CinematicHero (`components/CinematicHero.tsx`)

- Backdrop: texto decorativo gigante detrás del producto (`aria-hidden`)
- Overline: `.editorial-label` + headline serif multilínea
- Imagen flota con `animate-float`

### FilterTab (`app/catalogo/page.tsx`)

- Cormorant Garamond, 11px, uppercase, `tracking-[0.12em]`
- Estado activo: texto `neutral-900`, underline animado con `scaleX(1)` en `ease-reveal`
- Estado inactivo: `neutral-400`, underline oculto con `scaleX(0)`
- Línea base continua detrás de todos los tabs: `h-px bg-neutral-200`

### EtherealShadow (`components/ui/etheral-shadow.tsx`)

- Fondo animado con canvas/WebGL, usado como capa decorativa
- Layout global: blanco puro, `opacity: 0.03`
- Sección Finder: gris medio, alta opacidad, fondo negro

---

## Cursor personalizado

Activo solo en `(hover: hover) and (pointer: fine)` — es decir, solo en desktop con mouse real.

- Estado normal: punto negro de 8px, `border-radius: 50%`
- Estado `.active` (hover sobre interactivos): círculo de 40px, semitransparente con borde

---

## Clases utilitarias globales

| Clase | Descripción |
|---|---|
| `.glass` | Glassmorphism: blur 20px, fondo blanco 5%, borde blanco 10% |
| `.editorial-label` | Overline estándar: sans 11px, uppercase, tracking 0.2em, gray-mid |
| `.text-price` | Inter Mono bold, para cualquier cifra de precio |
| `.dark-scrollbar` | Scrollbar oscuro (para secciones con fondo negro) |

---

## Secciones negras

Algunas secciones usan `bg-black` con texto blanco. Las reglas son:

- Texto principal: `text-white`
- Texto secundario: `text-white/60` o `text-white/50`
- Botones en negro: `bg-white text-black` (inversión)
- Links secundarios: `border-b border-white/30 text-white/60`

---

## Selección de texto

```css
selection:bg-sapphire selection:text-white
```

Definido en `body` dentro del CSS base. No sobreescribir por sección.

---

## Scrollbar

- Track: blanco (`--color-white`)
- Thumb: `#E8E8E8` en reposo
- Thumb hover: `#2558A8` (sapphire-mid)
- Ancho: 6px
