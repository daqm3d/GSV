# Spec Delta

## Purpose

Permitir respaldar y restaurar la base de datos local en Google Drive usando la cuenta Google del usuario.

## ADDED Requirements

### Requirement: Respaldo a Google Drive
El sistema SHALL permitir subir un respaldo de la BD SQLite a Google Drive.

#### Scenario: Respaldo exitoso
- **WHEN** el usuario autenticado solicita respaldo y la API responde OK
- **THEN** el sistema confirma el respaldo con fecha/hora

#### Scenario: Error de respaldo
- **WHEN** falla red/permisos/API
- **THEN** el sistema no corrompe la BD local y muestra error recuperable

### Requirement: Restauración desde Google Drive
El sistema SHALL permitir restaurar un respaldo seleccionado.

#### Scenario: Confirmación previa
- **WHEN** el usuario inicia restauración
- **THEN** el sistema pide confirmación explícita antes de sobrescribir

#### Scenario: Restauración exitosa
- **WHEN** el usuario confirma y la descarga es válida
- **THEN** el sistema reemplaza la BD local y recarga datos

### Requirement: Requiere sesión válida
El sistema SHALL bloquear backup/restore sin sesión Google válida.

#### Scenario: Sin sesión
- **WHEN** el usuario no está autenticado
- **THEN** el sistema solicita iniciar sesión
