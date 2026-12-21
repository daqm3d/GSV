# Spec Delta

## Purpose

Permitir al usuario registrar y administrar múltiples vehículos para asociarles mantenimientos e historial.

## ADDED Requirements

### Requirement: Crear vehículo
El sistema SHALL permitir registrar un vehículo con datos básicos para su identificación.

#### Scenario: Registro exitoso
- **WHEN** el usuario ingresa tipo (moto/carro), alias y kilometraje actual válidos y confirma
- **THEN** el sistema guarda el vehículo y lo muestra en la lista

#### Scenario: Validación de mínimos
- **WHEN** faltan datos mínimos requeridos
- **THEN** el sistema impide guardar y señala los campos faltantes

### Requirement: Listar y seleccionar vehículos
El sistema SHALL mostrar los vehículos registrados y permitir abrir su detalle.

#### Scenario: Múltiples vehículos
- **WHEN** existen varios vehículos
- **THEN** el sistema lista todos y permite seleccionar cualquiera

### Requirement: Editar y eliminar vehículo
El sistema SHALL permitir actualizar datos y eliminar un vehículo.

#### Scenario: Actualización de kilometraje
- **WHEN** el usuario actualiza el kilometraje con un valor válido
- **THEN** el sistema guarda el nuevo valor

#### Scenario: Eliminación
- **WHEN** el usuario confirma eliminar un vehículo
- **THEN** el sistema elimina el vehículo y sus datos asociados locales
