# Spec Delta

## Purpose

Proveer una capa de persistencia local basada en SQLite en navegador para almacenar los datos de la app de forma offline.

## ADDED Requirements

### Requirement: Inicialización de base de datos SQLite
El sistema SHALL inicializar una base de datos SQLite en el navegador al iniciar la app.

#### Scenario: Primera ejecución
- **WHEN** la app inicia y no existe BD previa
- **THEN** el sistema crea la BD y el esquema inicial

#### Scenario: Ejecución posterior
- **WHEN** la app inicia y existe una BD persistida
- **THEN** el sistema carga la BD existente y conserva los datos

### Requirement: Persistencia local entre sesiones
El sistema SHALL persistir la BD localmente entre recargas/cierres del navegador.

#### Scenario: Recarga de la app
- **WHEN** el usuario guarda datos y recarga la app
- **THEN** los datos siguen disponibles

### Requirement: Exportación e importación de BD
El sistema SHALL permitir exportar e importar el binario de la BD para respaldo/restauración.

#### Scenario: Exportación
- **WHEN** se solicita exportar la BD
- **THEN** el sistema entrega el artefacto binario SQLite completo

#### Scenario: Importación
- **WHEN** se importa un artefacto SQLite válido
- **THEN** el sistema reemplaza la BD local y deja los datos disponibles
