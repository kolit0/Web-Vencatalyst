# Vencatalyst 2.0 — Archivo de Diseño en Figma

- **Archivo Figma:** [Vencatalyst 2.0 — Rediseño Web](https://www.figma.com/design/TBUIw5QHTkDJD0HFpZQ6T6)
- **`fileKey`:** `TBUIw5QHTkDJD0HFpZQ6T6`
- **Cuenta:** `kolo03057@gmail.com` (`planKey`: `team::1383439815074834778` — Starter)

## Páginas creadas (100% editables con variables, estilos y componentes)

1. **`Design System`** (`0:1`)
   - Colección de variables **`Vencatalyst Tokens`** (`Catálisis Dark`): `bg/ink-950`, `bg/ink-900`, `surface/card`, `border/subtle`, `brand/crimson-500`, `brand/crimson-400`, `brand/crimson-600`, `text/silver-50`, `text/silver-200`, `text/silver-400`, `radius/card`, `radius/button`, `space/md`, `space/lg`.
   - Estilos de texto vinculados a **Space Grotesk** y **Inter**: `Display/Hero`, `Heading/H1`, `Heading/H2`, `Heading/H3`, `Body/Base`, `Label/Mono`.
   - Componentes locales reutilizables con propiedades editables: `PrimaryButton`, `NavBar`, `ServiceCard`, `ProductLineCard`, `CategoryRow`, `ProductCard`.
2. **`Home — 1440`** (`2:67`, nodo raíz `3:8`)
   - Composición completa desktop 1440px: Hero + visualización molecular WebGL, Marquee de industrias, Servicios Industriales, Nuestras Líneas Químicas (`VENFOAM`, `VENPERSE®`, `VENFLOC®`, `VENTROL®`, `VENOIL`, `VENSAN®`), Categorías de Aplicación y Footer.
3. **`Productos & Ficha — 1440`** (`2:68`, nodo raíz `3:134`)
   - Vista de categoría con barra de búsqueda/actualización en vivo contra PostgreSQL, tarjetas de productos y vista previa del modal `<dialog>` de ficha técnica.

> **Nota sobre fotografías:** Las vistas se construyeron con capas vectoriales y componentes editables. Si deseas transferir los `imageHash` de las fotos reales de planta y laboratorio hacia Figma, puedes correr `generate_figma_design` apuntando al `fileKey` `TBUIw5QHTkDJD0HFpZQ6T6` con el servidor local corriendo en `http://localhost:4321`.
