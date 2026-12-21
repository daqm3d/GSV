# Design

## Context

Depende de 02 y 07. Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Backup/restore manual del archivo SQLite a Drive.
- Usar `appDataFolder` por defecto.

**Non-Goals:**
- Sync automático en tiempo real.

## Decisions

- **Decisión**: Opción B (Drive API). Exportar binario DB y subir.
- **Rationale**: persiste con cuenta Google sin backend.

## Risks / Trade-offs

- [Sobrescritura de datos] → confirmación explícita.
- [Permisos/scope] → scope mínimo de Drive.
