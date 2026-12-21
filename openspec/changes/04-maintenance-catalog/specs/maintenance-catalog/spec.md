# Spec Delta

## Purpose

Permitir definir los mantenimientos de cada vehículo con intervalos por fecha, por kilometraje o por ambos.

## ADDED Requirements

### Requirement: Crear mantenimiento con intervalo
El sistema SHALL permitir crear un mantenimiento indicando criterio por km, fecha o ambos.

#### Scenario: Por kilometraje
- **WHEN** el usuario define un intervalo en km válido
- **THEN** el sistema guarda el mantenimiento con ese intervalo

#### Scenario: Por fecha
- **WHEN** el usuario define un intervalo de tiempo válido
- **THEN** el sistema guarda el mantenimiento con ese intervalo

#### Scenario: Por ambos
- **WHEN** el usuario define km y tiempo
- **THEN** el sistema guarda ambos y usa el que venza primero

### Requirement: Sugerencias editables
El sistema SHALL ofrecer sugerencias de intervalos comunes editables.

#### Scenario: Valor sugerido
- **WHEN** el usuario elige un mantenimiento común
- **THEN** el sistema precarga un intervalo sugerido editable

### Requirement: Validación y edición
El sistema SHALL validar intervalos y permitir editar/desactivar mantenimientos.

#### Scenario: Intervalo inválido
- **WHEN** el intervalo es cero/negativo o falta criterio
- **THEN** el sistema rechaza el guardado

#### Scenario: Desactivación
- **WHEN** el usuario desactiva un mantenimiento
- **THEN** no genera recordatorios pero conserva historial
