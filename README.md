# GSV - Gestor de Servicio Vehicular

PWA para gestionar el servicio/mantenimiento de vehículos (moto/carro). Proyecto de aprendizaje con **Quasar (Vue 3 + Vite)**, **SQLite en navegador** y **Google (Auth + Drive)**.

> Estado actual: **Fase 01 - Base Quasar PWA** (scaffold, layout, i18n, Docker dev/prod).

## Objetivo de aprendizaje

Este proyecto se construye por fases para aprender paso a paso:
- **Quasar Framework**: estructura, componentes, router, boot files, modo PWA.
- **PWA**: manifest, service worker, instalación/offline.
- **i18n**: español/inglés con persistencia local.
- **SQLite en navegador** (fase 02): `sql.js` + persistencia.
- **Google** (fases 07/08): login y respaldo en Drive.

## Stack (fase 01)

- Quasar v2 + Vue 3 + Vite
- Vue Router
- Vue I18n (`es`, `en-US`)
- PWA mode (`@quasar/app-vite`)
- Estilos: **CSS nativo + componentes Quasar** (sin Bootstrap, sin DaisyUI)
- Gestor de paquetes: **pnpm** (vía Corepack)

## ¿Por qué pnpm?

Usamos `pnpm` en lugar de `npm` por seguridad y eficiencia:

- **Contenido direccionable (content-addressable store):** pnpm guarda paquetes en un store global y enlaza; evita duplicados y reduce riesgo de alterar dependencias.
- **Instalación más estricta:** por defecto evita que el código acceda a dependencias "fantasma" (no declaradas en `package.json`), lo que reduce comportamientos inesperados.
- **Lockfile (`pnpm-lock.yaml`):** fija versiones exactas para instalaciones reproducibles.
- **Mejor control en CI/Docker:** `pnpm install --frozen-lockfile` falla si el lockfile no coincide, útil para seguridad/reproducibilidad.

En este proyecto, Docker habilita pnpm con **Corepack** (`corepack enable`), que viene con Node.js.

## Estructura

```text
src/
  boot/           # boot files (i18n)
  css/            # estilos globales (CSS nativo)
  i18n/           # mensajes es / en-US
  layouts/        # layout principal
  pages/          # páginas (home, vehículos, mantenimientos, ajustes)
  router/         # rutas
src-pwa/          # manifest y service worker (modo PWA)
docker/           # config nginx para producción
openspec/         # planificación por fases (OpenSpec)
```

## Requisitos

- Docker + Docker Compose (recomendado)
- O Node.js 22+ / 24+ con Corepack (para ejecutar sin Docker)

## Desarrollo (Docker)

```bash
docker compose -f docker-compose.dev.yml up --build
```

App: http://localhost:9000

Notas:
- El código se monta como volumen (hot reload).
- `node_modules` se mantiene en un volumen del contenedor.
- El contenedor usa `pnpm` (Corepack).

Detener:

```bash
docker compose -f docker-compose.dev.yml down
```

## Producción (Docker)

Build + serve estático (Nginx):

```bash
docker compose up --build -d
```

App: http://localhost:8080

Detener:

```bash
docker compose down
```

## Desarrollo local (sin Docker)

```bash
corepack enable
pnpm install
pnpm run dev
```

## Build PWA

```bash
pnpm install
pnpm run build -- -m pwa
```

Salida: `dist/pwa/`

## Convenciones

- UI: componentes Quasar + CSS nativo (Flexbox/Grid, variables CSS).
- No usar Bootstrap ni DaisyUI.
- Idiomas soportados: Español (`es`) e Inglés (`en-US`).
- Paquetes: usar `pnpm` (no `npm`).

## Fases OpenSpec

La planificación está en `openspec/changes/`:
1. `01-app-foundation-pwa` (actual)
2. `02-local-sqlite-db`
3. `03-vehicle-registry`
4. `04-maintenance-catalog`
5. `05-service-history-due-status`
6. `06-maintenance-notifications`
7. `07-google-auth`
8. `08-google-drive-backup`
