# Tasks

## 1. Integración sql.js

- [ ] 1.1 Instalar/configurar `sql.js` en Quasar/Vite y verificar carga del WASM en dev.
- [ ] 1.2 Crear `DatabaseService` (init/exec/query/export/import) y verificar API básica con prueba smoke.

## 2. Esquema y persistencia

- [ ] 2.1 Crear esquema inicial (vehicles, maintenance_items, service_records, settings, schema_version) y verificar tablas creadas.
- [ ] 2.2 Implementar persistencia en IndexedDB (save/load) y verificar supervivencia tras recarga.
- [ ] 2.3 Agregar pruebas unitarias de round-trip (insertar, exportar, importar, leer) y verificar que pasan.
- [ ] 2.4 Documentar el modelo de datos y uso del servicio DB con ejemplos.
