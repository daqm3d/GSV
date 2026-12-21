# Design

## Context

Depende de 05. Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- In-app reminders confiables.
- Notification API best-effort.

**Non-Goals:**
- Web Push backend con entrega garantizada app cerrada.

## Decisions

- **Decisión**: calcular pendientes al abrir/cambiar datos; usar Notification API cuando haya permiso.
- **Rationale**: funciona sin backend y enseña límites reales de PWA.

## Risks / Trade-offs

- [Sin backend push] → no garantía con app cerrada; se documenta y se compensa con in-app.
