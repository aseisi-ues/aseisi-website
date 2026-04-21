# ASEISI App — Project Overview
**Fecha:** 2026-04-21

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Backend | Laravel 13 (PHP 8.3) |
| Frontend | React 19 + React Router 7 |
| Estilos | Tailwind CSS 4 |
| Build tool | Vite 8 |
| Base de datos | SQLite (archivo local: `database/database.sqlite`) |
| Autenticación | Laravel Sanctum (tokens de acceso personal) |
| HTTP client (frontend) | Axios |
| Queue / Cache | Driver de base de datos (SQLite) |

---

## Estructura del proyecto

```
aseisi-app/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Admin/              # CRUD del panel administrativo
│   │   │   │   ├── CommitteeController.php
│   │   │   │   ├── CounterController.php
│   │   │   │   ├── EventController.php
│   │   │   │   ├── NewsController.php
│   │   │   │   └── TeamMemberController.php
│   │   │   ├── AuthController.php  # Login / logout / registro
│   │   │   ├── Controller.php
│   │   │   └── PublicController.php
│   │   ├── Middleware/
│   │   └── Requests/
│   ├── Models/                     # Eloquent models
│   │   ├── Committee.php
│   │   ├── CommitteeUser.php
│   │   ├── Counter.php
│   │   ├── Event.php
│   │   ├── Gallery.php
│   │   ├── News.php
│   │   ├── Permission.php
│   │   ├── SiteSetting.php
│   │   ├── TeamMember.php
│   │   └── User.php
│   ├── Providers/
│   └── Services/
│       ├── AuthService.php
│       └── ImageService.php
├── database/
│   ├── migrations/                 # Historial de esquema de BD
│   ├── factories/
│   ├── seeders/
│   └── database.sqlite             # Archivo de base de datos local
├── resources/
│   └── js/                         # Aplicación React (SPA)
│       ├── app.js
│       ├── components/
│       │   ├── admin/              # Componentes del panel admin
│       │   ├── landing/            # Componentes de la página pública
│       │   │   ├── About.jsx
│       │   │   └── Hero.jsx
│       │   ├── forms/
│       │   └── ui/
│       ├── layouts/
│       │   ├── AdminLayout.jsx
│       │   └── PublicLayout.jsx
│       ├── context/
│       │   ├── AuthContext.jsx
│       │   └── ThemeContext.jsx
│       └── hooks/
│           ├── useApi.js
│           └── useAuth.js
├── routes/
│   └── web.php                     # Catch-all → sirve la SPA React
├── public/
├── .env                            # Variables de entorno (no commitear)
├── .env.example                    # Plantilla de variables de entorno
├── composer.json
├── package.json
└── vite.config.js
```

---

## Base de datos

- **Motor:** SQLite
- **Archivo:** `database/database.sqlite` (se crea automáticamente al migrar)
- **Tablas principales:**
  - `users` — usuarios del sistema
  - `counters` — contadores estadísticos del sitio
  - `events` — eventos de la asociación
  - `team_members` — miembros del equipo/directiva
  - `committees` — comités de la asociación
  - `news` — noticias/publicaciones
  - `gallery` — galería de imágenes
  - `site_settings` — configuración global del sitio
  - `personal_access_tokens` — tokens de Sanctum para la API

---

## Comandos para correr el proyecto

### Setup inicial (solo la primera vez)
```bash
composer run setup
```
Este comando hace todo: `composer install`, copia `.env`, genera la app key, corre las migraciones, `npm install` y hace el build de assets.

### Desarrollo (levanta todo en paralelo)
```bash
composer run dev
```
Levanta simultáneamente:
- `php artisan serve` → servidor Laravel en `http://localhost:8000`
- `npm run dev` → Vite con HMR en `http://localhost:5173`
- `php artisan queue:listen` → procesador de colas
- `php artisan pail` → visor de logs en tiempo real

### Comandos individuales
```bash
# Solo el servidor PHP
php artisan serve

# Solo el frontend con hot reload
npm run dev

# Build de producción de assets
npm run build

# Correr migraciones
php artisan migrate

# Correr seeders
php artisan db:seed

# Tests
composer run test
```

---

## Pasos iniciales para alguien nuevo al equipo

### 1. Requisitos previos
Asegúrate de tener instalado:
- **PHP 8.3+** — `php -v`
- **Composer** — `composer -V`
- **Node.js 18+** — `node -v`
- **npm** — `npm -v`

### 2. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd aseisi-app
```

### 3. Configurar variables de entorno
```bash
cp .env.example .env
```
Edita `.env` si es necesario (para desarrollo local el valor por defecto funciona con SQLite).

### 4. Setup completo con un solo comando
```bash
composer run setup
```

### 5. Levantar el entorno de desarrollo
```bash
composer run dev
```

### 6. Abrir en el navegador
- Frontend (React): `http://localhost:5173`
- API Laravel: `http://localhost:8000`

### Notas importantes
- El archivo `database/database.sqlite` **no se versiona** — se crea al correr `migrate`.
- El archivo `.env` **nunca se commitea**; usa `.env.example` como referencia.
- El frontend es una **SPA**: todas las rutas del navegador las maneja React Router. Laravel solo sirve el `index.html` raíz vía el catch-all en `routes/web.php`.
- Las llamadas a la API van a `/api/*` y son proxeadas por Vite a `localhost:8000` durante desarrollo.
