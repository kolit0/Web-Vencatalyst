# Guía de Despliegue en cPanel (`vencatalyst-next` → `public_html/`)

## 1. Compilar la versión de producción

```bash
cd vencatalyst-next
npm ci
npm run build
```

Esto genera la carpeta estática **`dist/`** con HTML pre-renderizado para todas las rutas:
- `/` (`index.html`)
- `/Inicio/` (`Inicio/index.html`)
- `/Productos/` (`Productos/index.html`)
- `/Productos/Alimentos/` (`Productos/Alimentos/index.html`)
- `/Productos/Industrial/` (`Productos/Industrial/index.html`)
- `/Productos/Pinturas/` (`Productos/Pinturas/index.html`)
- `/Productos/Calderas/` (`Productos/Calderas/index.html`)
- `/Productos/Aguas/` (`Productos/Aguas/index.html`)
- `/Admin/` (`Admin/index.html`)
- `/404.html`

## 2. Subir a cPanel sin romper el Backend Django ni PostgreSQL

1. Entra a **cPanel → Administrador de archivos → `public_html/`**.
2. **Haz respaldo completo** de `public_html/` antes de modificar nada.
3. Elimina **únicamente** los archivos del frontend anterior:
   - `index.html`
   - `assets/`
   - `vite.svg`
4. **NO ELIMINES ni sobrescribas** estas carpetas del servidor:
   - `apiDB/` (Passenger + Django REST API conectada a PostgreSQL)
   - `media/` (imágenes de productos, pictogramas de peligro y PDFs)
   - `static/` (archivos estáticos de Django Admin)
   - `.well-known/` (certificados SSL AutoSSL / Let's Encrypt)
5. Sube todo el contenido dentro de `vencatalyst-next/dist/` a `public_html/`.
6. **Fusiona `.htaccess`:**
   - Conserva el bloque `# php -- BEGIN cPanel-generated handler ... # php -- END cPanel-generated handler` de tu `.htaccess` actual en cPanel.
   - Mantén el contenido de `dist/.htaccess` (compresión GZIP, caché inmutable para `/_astro/*`, cabeceras de seguridad y `ErrorDocument 404 /404.html`).

## 3. Verificación post-despliegue

- Abre `https://vencatalyst.com.ve/` y comprueba la carga del Hero 3D y las animaciones.
- Navega a `/Productos/Alimentos`, `/Productos/Industrial`, `/Productos/Pinturas`, `/Productos/Calderas` y `/Productos/Aguas` para confirmar que cargan en tiempo real desde `https://ven-catalyst.com/apiDB/apiDB/...`.
- Envía una prueba desde `#Contacto` para verificar recepción en Web3Forms.
