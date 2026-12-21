# Spec Delta

## Purpose

Permitir registrar los servicios de mantenimiento realizados y consultar su historial por vehículo.

## ADDED Requirements

### Requirement: Registrar servicio realizado
El sistema SHALL permitir registrar la ejecución de un mantenimiento.

#### Scenario: Registro válido
- **WHEN** el usuario registra fecha y kilometraje del servicio
- **THEN** el sistema guarda el registro y actualiza el último servicio del mantenimiento

### Requirement: Historial por vehículo
El sistema SHALL mostrar historial de servicios por vehículo.

#### Scenario: Con historial
- **WHEN** el vehículo tiene servicios
- **THEN** el sistema lista fecha, km, mantenimiento y nota

#### Scenario: Sin historial
- **WHEN** no hay servicios
- **THEN** el sistema muestra estado vacío informativo
