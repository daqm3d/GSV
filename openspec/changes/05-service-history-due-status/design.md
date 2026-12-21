# Design

## Context

Depende de 04 y 02. Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Historial trazable.
- Cálculo determinista y testeable.

**Non-Goals:**
- Push notifications (fase 06).

## Decisions

- **Decisión**: lógica de cálculo en servicio puro (sin UI) + pruebas unitarias.
- **Rationale**: fácil de aprender/testear.

## Risks / Trade-offs

- [Km actual desactualizado] → permitir actualizar km en vehículo; estado por km depende de ese dato.
