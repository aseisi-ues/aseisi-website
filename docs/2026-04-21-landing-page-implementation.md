# Landing Page ASEISI — Implementación
**Fecha:** 2026-04-21

---

## Objetivo

Construcción de la landing page pública de ASEISI (Asociación de Estudiantes de Ingeniería en Sistemas Informáticos — UES), incluyendo el sistema de rutas frontend, sistema de diseño, secciones de contenido dinámico y formulario de contacto con persistencia en base de datos.

---

## Cambios en la base de datos

### Migración nueva
| Tabla | Archivo |
|---|---|
| `contact_messages` | `2026_04_21_220000_create_contact_messages_table.php` |

**Columnas de `contact_messages`:**
```
id, name, email, subject (nullable), message, is_read (bool, default false), timestamps
```

### Migración a PostgreSQL
El proyecto pasó de SQLite a **PostgreSQL** como motor de base de datos.

Pasos requeridos:
1. Crear la base de datos: `CREATE DATABASE aseisi_db;`
2. Actualizar `.env`:
   ```
   DB_CONNECTION=pgsql
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DATABASE=aseisi_db
   DB_USERNAME=postgres
   DB_PASSWORD=<tu_password>
   ```
3. Ejecutar `php artisan migrate`

---

## Backend — Archivos creados o modificados

### Rutas
| Archivo | Cambio |
|---|---|
| `routes/api.php` | **Nuevo** — define todos los endpoints de la API |
| `bootstrap/app.php` | **Modificado** — registra `routes/api.php` |

**Endpoints disponibles:**
```
GET  /api/public/counters     → contadores del hero
GET  /api/public/events       → eventos visibles
GET  /api/public/team         → miembros de directiva visibles
GET  /api/public/committees   → comités visibles
GET  /api/public/news         → noticias visibles
GET  /api/public/gallery      → galería visible
POST /api/contact             → guardar mensaje de contacto (público)
POST /api/login               → autenticación
POST /api/register            → registro de miembro
GET  /api/me                  → usuario autenticado (requiere token)
POST /api/logout              → cierre de sesión (requiere token)
```

### Controlador, modelo y request
| Archivo | Descripción |
|---|---|
| `app/Http/Controllers/ContactController.php` | Recibe y persiste mensajes del formulario |
| `app/Models/ContactMessage.php` | Modelo Eloquent de mensajes de contacto |
| `app/Http/Requests/ContactRequest.php` | Validación: name, email, subject?, message |

---

## Frontend — Archivos creados o modificados

### Entry point y router
| Archivo | Descripción |
|---|---|
| `resources/js/app.jsx` | **Nuevo** — monta React, define rutas con `react-router-dom` |

**Rutas definidas:**
```
/        → Landing
/login   → Login
*        → Redirect a /
```

### Páginas
| Archivo | Descripción |
|---|---|
| `resources/js/pages/Landing.jsx` | Orquesta todas las secciones; carga datos desde la API al montar |
| `resources/js/pages/Login.jsx` | Formulario de login; redirige a `/admin` o `/` según rol |

### Componentes de la landing
| Archivo | Sección | Descripción |
|---|---|---|
| `components/landing/Hero.jsx` | Hero | Ya existía — animación de contadores, gradiente, CTAs |
| `components/landing/About.jsx` | ¿Quiénes somos? | Ya existía — valores y misión de ASEISI |
| `components/landing/Events.jsx` | **Nuevo** | Grid de tarjetas de eventos con badges de estado (`upcoming`, `open`, `soon`) y metadatos |
| `components/landing/Team.jsx` | **Nuevo** | Tarjetas de directiva con avatar, rol, descripción y links a redes sociales |
| `components/landing/Gallery.jsx` | **Nuevo** | Grid de fotos/emojis con overlay de caption al hover |
| `components/landing/Contact.jsx` | **Nuevo** | Formulario con validación, selector de asunto, estado de éxito y llamada a `POST /api/contact` |

### Layouts
| Archivo | Cambio |
|---|---|
| `layouts/PublicLayout.jsx` | **Modificado** — navbar cambia de transparente a sólido al hacer scroll (`scrolled` class) |

### Estilos
| Archivo | Descripción |
|---|---|
| `resources/css/main.css` | **Nuevo** — sistema de diseño completo |

---

## Sistema de diseño (`main.css`)

### Paleta de colores
| Variable | Valor | Uso |
|---|---|---|
| `--primary` | `#1a56db` | Botones, links, iconos activos |
| `--accent` | `#d97706` | Detalles dorados (referencia UES) |
| `--bg` | `#ffffff` / `#0f172a` | Fondo principal |
| `--bg-secondary` | `#f1f5f9` / `#1e293b` | Fondo de secciones alternas |
| `--bg-card` | `#ffffff` / `#1e293b` | Tarjetas y formularios |

### Modo oscuro
Controlado con `data-theme="dark"` en `<html>`. El toggle está en la navbar (luna/sol).

### Componentes CSS incluidos
- Botones (`.btn`, `.btn-primary`, `.btn-outline`, `.btn-sm`, `.btn-lg`, …)
- Navbar con blur y transición de scroll
- Hero con gradiente radial + grid de puntos
- Secciones con `.fade-section` (animación IntersectionObserver)
- Tarjetas de eventos, equipo y galería
- Formulario de contacto (estados normal, éxito, error)
- Login page con glassmorphism
- Componentes UI: Card, Loading, Modal, Toast, Table, Badge

---

## Flujo de datos en la landing

```
Landing.jsx (mount)
    ├── GET /api/public/counters  → Hero (animación de números)
    ├── GET /api/public/events    → Events (grid de tarjetas)
    ├── GET /api/public/team      → Team (grid de directiva, oculto si vacío)
    └── GET /api/public/gallery   → Gallery (grid de fotos)

Contact.jsx (submit)
    └── POST /api/contact  → ContactController → contact_messages (DB)

Login.jsx (submit)
    └── POST /api/login  → AuthController → token Sanctum → localStorage
```

---

## Notas técnicas

- Las secciones usan `IntersectionObserver` para activar `fade-in` al entrar al viewport.
- La navbar usa `scroll` listener para agregar/quitar la clase `.scrolled` (cambia opacity del fondo).
- Los eventos y galería muestran el gradiente + emoji como placeholder cuando no hay imagen cargada.
- El formulario de contacto no requiere autenticación.
- Los mensajes recibidos quedan en `contact_messages` con `is_read = false`; pendiente de panel admin para gestionarlos.
