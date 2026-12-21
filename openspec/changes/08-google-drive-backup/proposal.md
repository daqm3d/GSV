# Proposal

## Why

El usuario quiere persistir/respaldar su BD SQLite local usando su cuenta de Google para no perder datos.

## What Changes

- Backup de la BD SQLite a Google Drive (opción B).
- Restauración desde Drive con confirmación.
- Manejo de errores/permisos.

## Capabilities

### New Capabilities
- `google-drive-backup`: Respaldo y restauración de BD SQLite en Google Drive.

### Modified Capabilities
<!-- None. -->

## Impact

- Google Drive API.
- Requiere sesión Google (fase 07) y export/import DB (fase 02).
