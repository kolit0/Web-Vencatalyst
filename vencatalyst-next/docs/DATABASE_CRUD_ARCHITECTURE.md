# Arquitectura de Base de Datos PostgreSQL y Futuro Panel CRUD

Este documento describe cómo la ventana de **Productos** de `vencatalyst-next/` está preparada para conectarse en vivo a PostgreSQL (hosteable en cPanel) y reflejar de inmediato los cambios realizados desde una futura web administrativa con inicio de sesión.

---

## 1. Principio clave: Cero productos estáticos en el HTML

A diferencia de las secciones institucionales (que se compilan a HTML estático para máxima velocidad y SEO), las páginas de categoría (`/Productos/Alimentos`, `/Productos/Industrial`, `/Productos/Pinturas`, `/Productos/Calderas`, `/Productos/Aguas`):

1. Realizan peticiones `GET` en tiempo real mediante `src/lib/products-api.ts` con `cache: 'no-store'`.
2. Resuelven dinámicamente rutas de imágenes y documentos (`imageProduct`, `imageDanger`, `fichaPdf`, `hojaPdf`) con `PUBLIC_MEDIA_BASE_URL`.
3. Incluyen un botón **Actualizar** en la barra del catálogo para recargar directamente desde la base de datos sin recargar la página completa.
4. En **producción** (`npm run build`), nunca muestran datos ficticios si la API falla; en **desarrollo local** (`import.meta.env.DEV`), ofrecen datos de ejemplo cuando la política CORS bloquea `localhost`.

---

## 2. Esquema PostgreSQL compatible con cPanel (`apiDataB`)

En cPanel (**Bases de Datos PostgreSQL**), la base de datos existente (`vencatal_Products`) ya define 5 tablas equivalentes en Django (`apiDataB/apiDataB/vencatalystProductos/models.py`):

| Ruta Web (`vencatalyst-next`) | Endpoint API (`GET`) | Tabla / Modelo |
|---|---|---|
| `/Productos/Alimentos` | `/apiDB/apiDB/alimento/` | `Alimento` |
| `/Productos/Industrial` | `/apiDB/apiDB/industrial/` | `Industrial` |
| `/Productos/Pinturas` | `/apiDB/apiDB/pintura/` | `Pintura` |
| `/Productos/Calderas` | `/apiDB/apiDB/calderas/` | `Calderas` |
| `/Productos/Aguas` | `/apiDB/apiDB/agua/` | `Agua` |

Campos esperados por producto (JSON):
```json
{
  "id": 1,
  "title": "Nombre comercial",
  "presentation": "Carboya 20 L / Tambor 200 L",
  "description": "Descripción técnica y aplicaciones",
  "imageProduct": "https://ven-catalyst.com/media/media/products/...",
  "imageDanger": "https://ven-catalyst.com/media/media/danger/...",
  "fichaPdf": "https://ven-catalyst.com/media/pdf/Ficha-Tecnica/...",
  "hojaPdf": "https://ven-catalyst.com/media/pdf/Hojas-Seguridad/..."
}
```

---

## 3. Panel `/Admin` integrado y configuración en `apiDataB` (cPanel PostgreSQL)

La web ya incluye una página de administración privada en **`/Admin`** (accesible discretamente desde el botón de candado en el footer), con login y CRUD sencillo (crear, editar, eliminar productos e imágenes/PDFs) manteniendo la estética de Vencatalyst 2.0.

Para activarlo en producción contra tu base de datos PostgreSQL en cPanel (`apiDataB`):

1. **Habilitar autenticación por Token en `apiDataB/django_crud_api/settings.py`**:
   - Añade `'rest_framework.authtoken'` a `INSTALLED_APPS`.
   - Ejecuta `python manage.py migrate` y crea un usuario administrador (`python manage.py createsuperuser`).
2. **Exponer el endpoint de login en `apiDataB/vencatalystProductos/urls.py`**:
   ```python
   from rest_framework.authtoken.views import obtain_auth_token
   urlpatterns = [
       path('apiDB/', include(router.urls)),
       path('apiDB/auth/login/', obtain_auth_token, name='api_token_auth'),
   ]
   ```
3. **Proteger escritura en `apiDataB/vencatalystProductos/views.py`**:
   - Añadir `permission_classes = [IsAuthenticatedOrReadOnly]` en cada `ModelViewSet` (`AlimentoView`, `IndustrialView`, `PinturaView`, `CalderasView`, `AguaView`) y `authentication_classes = [TokenAuthentication, SessionAuthentication]` para que la web pública haga `GET` libremente y solo usuarios autenticados puedan usar `POST`, `PATCH` y `DELETE`.
4. **CORS en `apiDataB/django_crud_api/settings.py`**:
   - Mantener `"https://vencatalyst.com.ve"` (y `"https://www.vencatalyst.com.ve"`) en `CORS_ALLOWED_ORIGINS`.
5. **Conexión desde `vencatalyst-next/`**:
   - Solo basta ajustar `.env` (`PUBLIC_API_BASE_URL`, `PUBLIC_AUTH_URL`, `PUBLIC_MEDIA_BASE_URL`) y volver a ejecutar `npm run build`.
