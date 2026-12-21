# Proposal

## Why

Se necesita una base de proyecto clara para aprender Quasar y PWA antes de implementar lógica de negocio. Esta fase crea el cimiento técnico y de UI sobre el que se construirán los demás componentes.

## What Changes

- Inicializar app Quasar (Vue 3 + Vite) en modo PWA.
- Definir layout/navegación principal y estructura modular por features.
- Configurar i18n en español e inglés con selector y persistencia.
- Establecer estilos con CSS nativo moderno + componentes/estilos de Quasar (sin Bootstrap, sin DaisyUI).
- Definir preferencias base de la app (idioma y ajustes iniciales).
- Dockerizar el proyecto con configuración separada para desarrollo y producción.

## Capabilities

### New Capabilities
- `app-foundation`: Shell PWA de Quasar, navegación, i18n ES/EN, preferencias base y lineamientos de estilos (CSS nativo + Quasar).

### Modified Capabilities
<!-- None. -->

## Impact

- Código nuevo de app Quasar (scaffold + configuración PWA/i18n).
- Dependencias: Quasar, plugin PWA, Vue I18n (según setup de Quasar).
- Sin backend; base offline-first del shell.
