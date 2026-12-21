# Design

## Context

Depende de 03 (vehículos) y 02 (DB). Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Configurar items por vehículo.
- Soportar km/fecha/ambos.

**Non-Goals:**
- Registro de ejecución (fase 05).

## Decisions

- **Decisión**: modelo con campos `interval_km`/`interval_days` nullable.
- **Rationale**: flexible y simple en SQL.

## Risks / Trade-offs

- [Intervalos reales varían] → sugerencias editables, no valores rígidos.
