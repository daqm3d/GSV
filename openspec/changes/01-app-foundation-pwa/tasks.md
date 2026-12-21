# Tasks

## 1. Scaffold y PWA

- [x] 1.1 Inicializar proyecto Quasar (Vue 3 + Vite, modo PWA) y verificar que `quasar dev` levanta la app.
- [x] 1.2 Crear layout principal y rutas base (Home/Vehículos/Mantenimientos/Ajustes) y verificar navegación en desktop/móvil.
- [x] 1.3 Configurar manifest/service worker básico y verificar instalabilidad/offline del shell en DevTools.

## 2. i18n y estilos

- [x] 2.1 Configurar i18n `es`/`en` con selector y persistencia local; verificar cambio y persistencia al recargar.
- [x] 2.2 Definir convención de estilos (CSS nativo + Quasar, sin Bootstrap/DaisyUI) y aplicar en layout; verificar ausencia de dependencias Bootstrap/DaisyUI.
- [x] 2.3 Documentar comandos de ejecución/build y estructura del proyecto; verificar que el README coincide con comandos reales.

## 3. Dockerización (dev/prod)

- [x] 3.1 Crear `Dockerfile.dev` y `docker-compose.dev.yml` para desarrollo (bind mount + hot reload con `quasar dev`); verificar que la app levanta en contenedor.
- [x] 3.2 Crear `Dockerfile` de producción multi-stage (build PWA + Nginx estático) y compose de producción; verificar build y servido de la PWA.
- [x] 3.3 Documentar comandos Docker dev/prod en README y verificar que funcionan.
