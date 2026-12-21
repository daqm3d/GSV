# Design

## Context

Depende de 01. Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Google Identity Services token client.
- Sesión local mínima.

**Non-Goals:**
- Backend propio.

## Decisions

- **Decisión**: GIS + scopes mínimos para Drive en fase 08.
- **Rationale**: simple y sin servidor.

## Risks / Trade-offs

- [Expiración de token] → re-auth y manejo de errores.
