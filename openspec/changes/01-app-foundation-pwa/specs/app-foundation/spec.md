# Spec Delta

## Purpose

Proveer la base de la aplicación PWA en Quasar con navegación, soporte bilingüe y preferencias iniciales para construir el resto de componentes.

## ADDED Requirements

### Requirement: Shell de aplicación PWA
El sistema SHALL proveer una estructura base de app Quasar con layout, navegación y configuración PWA.

#### Scenario: Arranque de la app
- **WHEN** el usuario abre la aplicación
- **THEN** el sistema muestra el layout principal con navegación a las secciones disponibles

#### Scenario: Instalabilidad PWA
- **WHEN** el navegador cumple los requisitos de PWA
- **THEN** la app expone manifest e íconos válidos para instalación

### Requirement: Idioma español e inglés
El sistema SHALL permitir usar la interfaz en español e inglés.

#### Scenario: Cambio de idioma
- **WHEN** el usuario cambia el idioma en preferencias
- **THEN** la UI actualiza los textos al idioma seleccionado y persiste la preferencia

#### Scenario: Idioma persistido
- **WHEN** el usuario recarga o reabre la app
- **THEN** el sistema aplica el último idioma seleccionado

### Requirement: Estilos con CSS nativo y Quasar
El sistema SHALL usar CSS nativo moderno y estilos/componentes de Quasar para la UI.

#### Scenario: Estilos permitidos
- **WHEN** se implementa una vista o componente
- **THEN** se usan componentes/estilos de Quasar y CSS nativo (Flexbox/Grid/variables) sin incluir Bootstrap ni DaisyUI
