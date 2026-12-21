# Spec Delta

## Purpose

Calcular el estado de vencimiento de mantenimientos según fecha y/o kilometraje para identificar pendientes.

## ADDED Requirements

### Requirement: Cálculo de próximo vencimiento
El sistema SHALL recalcular el próximo vencimiento al registrar un servicio.

#### Scenario: Recalculo por km
- **WHEN** el mantenimiento es por km
- **THEN** próximo vencimiento = km del servicio + intervalo

#### Scenario: Recalculo por fecha
- **WHEN** el mantenimiento es por fecha
- **THEN** próximo vencimiento = fecha del servicio + intervalo

#### Scenario: Ambos criterios
- **WHEN** el mantenimiento usa fecha y km
- **THEN** el estado se determina por el criterio que venza primero

### Requirement: Estado de mantenimiento
El sistema SHALL clasificar mantenimientos activos en al día, próximo o vencido.

#### Scenario: Vencido
- **WHEN** la fecha/km actual supera el umbral de vencimiento
- **THEN** el estado es vencido

#### Scenario: Próximo
- **WHEN** está dentro de la ventana de anticipación
- **THEN** el estado es próximo
