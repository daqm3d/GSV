# Design

## Context

Depende de `02-local-sqlite-db`. Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- CRUD completo sobre tabla `vehicles`.
- UI Quasar responsive (lista + formulario).

**Non-Goals:**
- Cálculo de mantenimientos (fase 04/05).

## Decisions

- **Decisión**: formulario único crear/editar con validación en cliente.
- **Rationale**: simple y reusable.

## Risks / Trade-offs

- [Borrado con datos asociados] → confirmar antes y eliminar en cascada local.
