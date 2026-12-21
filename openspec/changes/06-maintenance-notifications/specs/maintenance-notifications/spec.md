# Spec Delta

## Purpose

Informar al usuario sobre mantenimientos próximos o vencidos mediante recordatorios en la app y notificaciones del navegador.

## ADDED Requirements

### Requirement: Recordatorios in-app
El sistema SHALL mostrar mantenimientos próximos o vencidos dentro de la app.

#### Scenario: Hay pendientes
- **WHEN** el usuario abre la app
- **THEN** el sistema muestra un resumen visible de pendientes

#### Scenario: Sin pendientes
- **WHEN** no hay mantenimientos próximos/vencidos
- **THEN** el sistema muestra estado sin alertas

### Requirement: Notificaciones del navegador
El sistema SHALL soportar notificaciones del navegador cuando haya permiso y soporte.

#### Scenario: Permiso concedido
- **WHEN** el usuario concede permiso
- **THEN** el sistema puede mostrar notificaciones de recordatorio

#### Scenario: Permiso denegado o no soportado
- **WHEN** el permiso es denegado o no hay soporte
- **THEN** el sistema mantiene recordatorios in-app e informa el estado

### Requirement: Anticipación configurable
El sistema SHALL permitir configurar la ventana de anticipación.

#### Scenario: Cambio de ventana
- **WHEN** el usuario ajusta días/km de anticipación
- **THEN** el sistema recalcula el estado próximo con esa configuración
