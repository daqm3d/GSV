# Proposal

## Why

El usuario necesita registrar servicios realizados y saber qué mantenimiento está al día, próximo o vencido.

## What Changes

- Registro de servicios realizados (historial).
- Recalculo de próximo vencimiento y estado (al día/próximo/vencido).

## Capabilities

### New Capabilities
- `service-history`: Registro de servicios e historial por vehículo.
- `maintenance-due-status`: Cálculo de vencimiento/próximo estado por fecha/km.

### Modified Capabilities
<!-- None. -->

## Impact

- Tablas `service_records` y campos de próximo vencimiento en `maintenance_items`.
- Lógica de cálculo reutilizada por notificaciones.
