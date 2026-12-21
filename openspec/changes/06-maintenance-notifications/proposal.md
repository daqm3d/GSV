# Proposal

## Why

El usuario necesita recordar mantenimientos próximos/vencidos sin revisar manualmente cada vez.

## What Changes

- Resumen in-app de pendientes.
- Notificaciones del navegador (Notification API / Service Worker) con manejo de permisos.
- Configuración de ventana de anticipación.

## Capabilities

### New Capabilities
- `maintenance-notifications`: Recordatorios in-app y notificaciones del navegador para mantenimientos.

### Modified Capabilities
<!-- None. -->

## Impact

- Uso de Service Worker/Notification API.
- Dependencia de estados calculados (fase 05).
