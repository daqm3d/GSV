# Design

## Context

Fase inicial greenfield. Ver `proposal.md` para motivación. Esta base habilita el aprendizaje de Quasar/PWA antes de SQLite y Google.

## Goals / Non-Goals

**Goals:**
- Quasar v2 + Vue 3 + Vite en modo PWA.
- Layout responsive y navegación simple.
- i18n ES/EN con persistencia local.
- Convención de estilos: CSS nativo + Quasar, sin Bootstrap/DaisyUI.

**Non-Goals:**
- Lógica de negocio de vehículos/mantenimientos.
- Integraciones con Google o SQLite (fases posteriores).

## Decisions

### Quasar PWA
- **Decisión**: Usar `quasar create`/setup con modo PWA.
- **Rationale**: flujo oficial y aprendizaje real del framework.
- **Alternativa**: Vue + plugin PWA manual (más fricción).

### CSS
- **Decisión**: CSS nativo moderno + componentes Quasar. Prohibido Bootstrap/DaisyUI.
- **Rationale**: evita conflictos y refuerza fundamentos CSS.

### i18n
- **Decisión**: Vue I18n integrado por Quasar con mensajes `es`/`en`.
- **Rationale**: estándar del stack.

### Docker (dev/prod)
- **Decisión**: Dos configuraciones separadas.
  - Desarrollo: `Dockerfile.dev` + `docker-compose.dev.yml` (o compose con target dev) con bind mount y hot reload (`quasar dev`).
  - Producción: `Dockerfile` multi-stage (build Quasar PWA) + servidor estático liviano (ej. Nginx) y `docker-compose.yml`/`docker-compose.prod.yml`.
- **Rationale**: entornos reproducibles; dev rápido; prod optimizado.
- **Alternativa**: un solo Dockerfile con args (menos claro para aprendizaje).

## Risks / Trade-offs

- [Configuración PWA inicial confusa] → Mitigar con checklist y verificación en DevTools.
- [Sobrecarga de estilos] → Mitigar con convención única (Quasar + CSS nativo).
