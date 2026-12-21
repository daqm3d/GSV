# Proposal

## Why

La app requiere persistencia local offline-first y el usuario quiere aprender SQLite. Esta fase implementa la capa de datos local reusable por los demás componentes.

## What Changes

- Integrar `sql.js` (SQLite WASM) en la app Quasar.
- Crear esquema SQLite inicial y servicio de acceso a datos.
- Persistir la BD en IndexedDB y soportar exportación/importación binaria.

## Capabilities

### New Capabilities
- `local-sqlite-db`: Capa de base de datos SQLite local en navegador con persistencia y exportación/importación.

### Modified Capabilities
<!-- None. -->

## Impact

- Dependencia `sql.js` (WASM).
- Nuevo módulo `db/` (inicialización, esquema, queries, persistencia).
- Base para vehículos, mantenimientos, historial y backup.
