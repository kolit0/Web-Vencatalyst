# Vencatalyst 2.0 — Plan maestro de modernización

> **Archivo de continuidad.** Si el modelo/agente cambia, lee este archivo primero, revisa la sección
> **Estado** (checklist) y continúa desde la primera casilla sin marcar. Actualiza las casillas al terminar cada paso.

## 0. Contexto (lo que existe hoy)

| Pieza | Ubicación | Notas |
|---|---|---|
| Build actual (prod) | `public_html/public_html/` | SPA Vite + React 18 + Tailwind 3 + DaisyUI, React Router, framer-motion, HeadlessUI, axios, sweetalert2 |
| Réplica fuente del build | `vencatalyst-replica/` | Reconstrucción 1:1 del bundle (referencia de contenido) |
| Backend | `apiDataB/apiDataB/` | Django 4 + DRF, Passenger (cPanel). **No se toca.** |
| API pública | `https://ven-catalyst.com/apiDB/apiDB/{alimento,industrial,pintura,calderas,agua}/` | Campos: `id,title,presentation,description,imageProduct,imageDanger,fichaPdf,hojaPdf`. CORS solo permite `https://vencatalyst.com.ve` |
| Formulario | Web3Forms `access_key 6b0755ff-8807-4cb8-ac43-586512582587` | Se mantiene |
| WhatsApp | `+584127340992` | Se mantiene |
| Contacto | Urb. Ind. El Recreo, 1era Av. c/c "D", Parcela I-186, Galpón 87-261, Flor Amarillo, Valencia, Carabobo · (0241) 833-6097 · info@vencatalyst.com.ve | |
| Instagram | `https://www.instagram.com/vencatalyst` | |

**URLs que deben seguir funcionando:** `/`, `/Inicio`, `/Productos`, `/Productos/Alimentos`, `/Productos/Industrial`, `/Productos/Pinturas`, `/Productos/Calderas`, `/Productos/Aguas`, `/#Servicios`, `/#Contacto`.

## 1. Decisión de stack (compatible con cPanel)

cPanel sirve archivos estáticos con Apache → la salida debe ser **HTML estático** (sin Node en runtime).

| Capa | Elección | Por qué |
|---|---|---|
| Framework | **Astro 7** (`output: 'static'`, `build.format: 'directory'`) | Genera un `index.html` real por ruta → SEO, LCP rápido, cero rewrites SPA, se sube tal cual a `public_html` |
| Estilos | **Tailwind CSS 4** (`@tailwindcss/vite`) + CSS nativo moderno (OKLCH, `@layer`, `@property`, scroll-driven animations, `@starting-style`) | Tokens en `@theme` |
| Animación | **GSAP 3.15** (ScrollTrigger + SplitText, ahora gratis) + **Lenis** (smooth scroll) + CSS scroll-driven donde aplique | Animaciones "award-level" con fallback `prefers-reduced-motion` |
| 3D | **Three.js** (hero: campo molecular/catalítico interactivo en WebGL, shaders propios) | Cargado diferido, fallback estático si no hay WebGL o reduced-motion |
| Transiciones entre páginas | **Cross-document View Transitions** nativas (`@view-transition { navigation: auto }`) | MPA real, sin router JS; Firefox degrada a navegación normal |
| Overlays | `<dialog>` nativo (menú móvil, ficha de producto) | Accesible, top-layer, Esc/light-dismiss |
| Formularios | HTML nativo + `:user-invalid` + fetch a Web3Forms + toast propio (sin sweetalert2) | Menos JS |
| Imágenes | `astro:assets` (sharp) → AVIF/WebP + `srcset`, `fetchpriority="high"` en LCP | Las PNG actuales pesan 1.2–2.3 MB |
| Fuentes | Self-host con `@fontsource-variable/*` (Space Grotesk display + Inter texto) | Sin dependencias externas en cPanel |
| Datos productos | Fetch en cliente a la API Django (igual que hoy) + estados loading/empty/error + datos demo solo en `DEV` | CORS de prod ya permite el dominio |

## 2. Dirección de arte — "Catálisis"

- **Concepto:** la química como energía. Fondo tinta profunda (`#04060D` / `#00092C` heredado), rojo de marca `#ED1939` / `#AE0F26` como "energía de activación", blancos fríos, acentos de brillo (glow) y grano fílmico sutil.
- **Tipografía:** Space Grotesk (titulares enormes, tracking negativo) + Inter (texto). Escala fluida con `clamp()`.
- **Motion principles:** entradas con split de caracteres/líneas, máscaras `clip-path`, parallax de profundidad, secciones fijadas (pin) con scroll horizontal, cursor magnético, marquee infinito, contadores, transición de página con cortina roja.
- **Accesibilidad:** `prefers-reduced-motion` → sin Lenis, sin 3D animado, sin scrub; foco visible; contraste AA; landmarks; `lang="es"`.

## 3. Arquitectura de páginas y secciones

```
/                       Home
  ├─ Nav flotante (glass pill, links magnéticos, menú móvil <dialog>)
  ├─ Hero 3D: "Química que impulsa la industria" + canvas WebGL molecular + CTA
  ├─ Marquee de industrias (12 sectores del texto original)
  ├─ Manifiesto: texto que se ilumina palabra a palabra con el scroll
  ├─ Servicios (#Servicios): sección pin + scroll horizontal (Maquila, I+D, Laboratorio)
  ├─ Planta: imagen del galpón con reveal clip-path expansivo + parallax
  ├─ Líneas de producto: 6 tarjetas spotlight (VENFOAM, VENPERSE®, VENFLOC®, VENTROL®, VENOIL, VENSAN®)
  ├─ Categorías: 5 filas grandes con hover-reveal de imagen → /Productos/<cat>
  ├─ CTA + Contacto (#Contacto): formulario Web3Forms + info + mapa (link)
  └─ Footer: wordmark gigante, links, Instagram, WhatsApp
/Inicio                 = Home (misma página, canonical a /)
/Productos              Hero de página + grid de 5 categorías + contacto
/Productos/<Cat>        Hero + buscador + grid de productos (API) + <dialog> de ficha con PDFs (ficha técnica / hoja de seguridad)
404                     Página 404 con estilo
```

## 4. Estructura del proyecto (`vencatalyst-next/`)

```
vencatalyst-next/
  PLAN.md                     ← este archivo
  astro.config.mjs
  package.json
  public/                     favicon, .htaccess, robots.txt
  src/
    assets/                   imágenes originales (optimizadas en build)
    data/site.ts              contenido (servicios, líneas, categorías, contacto)
    data/categories.ts        slug ↔ endpoint API ↔ título
    styles/global.css         Tailwind 4 + tokens + utilidades + view transitions
    layouts/BaseLayout.astro  <head>, fuentes, nav, footer, scripts globales
    components/*.astro        Nav, Hero, Marquee, Manifesto, Services, Plant, ProductLines, Categories, Contact, Footer, PageHero, ProductGrid, WhatsAppFab, Cursor
    scripts/
      motion.ts               Lenis + GSAP ScrollTrigger + SplitText (init global, respeta reduced-motion)
      hero-scene.ts           Three.js escena molecular
      products.ts             fetch API + render + dialog
      contact.ts              envío Web3Forms + toast
    pages/
      index.astro
      Inicio.astro
      Productos/index.astro
      Productos/[categoria].astro   (getStaticPaths: Alimentos, Industrial, Pinturas, Calderas, Aguas)
      404.astro
  figma/                      notas/IDs del archivo Figma generado
```

## 5. Figma (diseño)

Cuenta conectada: `kolo03057@gmail.com` (plan **Starter** → cuota MCP muy limitada; usar pocas llamadas grandes).
1. Cargar skills `figma-create-new-file` → `create_new_file` ("Vencatalyst 2.0 — Rediseño").
2. Cargar `figma-use` + `figma-generate-design`; crear página "Design System" con variables (colores/espaciado/radios) y estilos de texto, y página "Home" construida por secciones (componentes locales para tarjetas de servicio/línea/categoría).
3. Con el sitio corriendo (`npm run dev`), `generate_figma_design` para capturar la versión final y transferir imágenes.
4. Guardar `fileKey`/URL en `figma/README.md`.
> Si la cuota Figma se agota, **no bloquear**: el código es la fuente de verdad; documentar en `figma/README.md` qué falta.

## 6. Despliegue en cPanel

1. `npm ci && npm run build` → carpeta `dist/`.
2. En cPanel → Administrador de archivos → `public_html/`: **respaldar** y borrar solo los archivos del front viejo (`index.html`, `assets/`, `vite.svg`). **NO borrar** `media/`, `static/`, `apiDB/`, `.well-known/`, `.htaccess` del handler PHP (se fusiona).
3. Subir el contenido de `dist/` (incluye `.htaccess` con caché, compresión, 404 y redirecciones).
4. Verificar las 8 URLs + formulario + carga de productos.

## 7. Estado (checklist de ejecución)

- [x] F0. Análisis del build actual y backend
- [x] F1. Plan maestro (este archivo)
- [x] F2. Scaffold Astro + Tailwind 4 + deps + assets copiados
- [x] F3. Tokens de diseño, global.css, BaseLayout, fuentes, view transitions
- [x] F4. Nav + menú móvil (dialog) + Footer + WhatsApp FAB + cursor
- [x] F5. Hero 3D (Three.js) + SplitText
- [x] F6. Marquee + Manifiesto + Servicios (pin horizontal) + Planta
- [x] F7. Líneas de producto + Categorías + Contacto (Web3Forms)
- [x] F8. Páginas /Productos y /Productos/[categoria] (API + dialog + PDFs + buscador) + 404 + /Inicio
- [x] F9. motion.ts global (Lenis/GSAP/reduced-motion) y pulido de animaciones
- [x] F10. `.htaccess`, robots, SEO (meta/OG/JSON-LD), build OK sin errores
- [x] F11. Figma: archivo + design system + captura del sitio
- [x] F12. Verificación final (build, preview, rutas) + README de despliegue

## 8. Notas para quien continúe

- Comandos: `cd vencatalyst-next && npm install && npm run dev` (http://localhost:4321) · `npm run build` · `npm run preview`.
- En local la API dará error CORS → en `DEV` se usan datos demo (`src/data/demo-products.ts`). En producción usa la API real.
- Guías de `modern-web-guidance` aplicadas: `motion`, `cross-document-transitions`, `scroll-entry-exit-effects`, `dialog`, `navigation-drawer`, `validate-input-after-interaction`, `optimize-image-priority`, `scroll-progress-indicator`, `parallax-scroll-effects` (copias en el scratch del agente; re-consultar con `npx -y modern-web-guidance@latest retrieve <id>`).
