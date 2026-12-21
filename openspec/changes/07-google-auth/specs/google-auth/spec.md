# Spec Delta

## Purpose

Permitir que el usuario inicie y cierre sesión con su cuenta de Google para identificarlo y habilitar funciones de respaldo.

## ADDED Requirements

### Requirement: Inicio de sesión con Google
El sistema SHALL permitir autenticarse con Google.

#### Scenario: Login exitoso
- **WHEN** el usuario completa el flujo de Google correctamente
- **THEN** el sistema crea sesión local activa y muestra identidad básica

#### Scenario: Login fallido/cancelado
- **WHEN** el flujo falla o se cancela
- **THEN** el sistema no crea sesión y muestra error entendible

### Requirement: Cierre y persistencia de sesión
El sistema SHALL permitir cerrar sesión y restaurarla si sigue válida.

#### Scenario: Cierre de sesión
- **WHEN** el usuario cierra sesión
- **THEN** el sistema limpia estado local y bloquea acciones protegidas

#### Scenario: Sesión inválida/expirada
- **WHEN** la sesión ya no es válida
- **THEN** el sistema solicita re-autenticación
