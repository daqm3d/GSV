# Design

## Context

Fase de datos. Depende de la base Quasar (01). Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- `sql.js` WASM cargando en Quasar/Vite.
- Esquema versionado (`schema_version`).
- Persistencia en IndexedDB.
- API de servicio DB encapsulada.

**Non-Goals:**
- UI completa de negocio.
- Sincronización remota.

## Decisions

### Motor SQLite
- **Decisión**: `sql.js`.
- **Rationale**: modelo mental "archivo SQLite" y fácil export para Drive.
- **Alternativa**: `wa-sqlite` (más complejo).

### Persistencia
- **Decisión**: guardar binario en IndexedDB.
- **Rationale**: robusto en navegador.

## Risks / Trade-offs

- [Carga WASM] → carga controlada/indicador.
- [Pérdida IndexedDB] → export/backup en fases siguientes.
