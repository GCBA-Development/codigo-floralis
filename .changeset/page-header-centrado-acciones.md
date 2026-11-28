---
"@gcba-development/codigo-floralis": minor
---

PageHeader: título centrado, acciones como datos con menú responsive y nuevo `Menu`.

- Título al medio en una grilla de 3 zonas (`start` / título / acciones), centrado aunque los laterales tengan anchos distintos.
- Fix mobile: el título ya no se parte letra por letra cuando hay acciones; `end` baja a una fila propia.
- `actions?: readonly PageHeaderAction[]` + `maxVisibleActions` (default 2): botones en desktop, menú "Acciones" si son más, y siempre un botón ícono con menú en mobile.
- Nuevo componente `Menu` (`Menu`, `MenuTrigger`, `MenuContent`, `MenuItem`, `MenuLinkItem`, `MenuSeparator`) sobre Base UI.

**BREAKING**: `actions` ya no acepta `ReactNode` (era alias deprecado de `end`). Migración: pasá ese JSX en `end`, o convertí los botones en una lista `PageHeaderAction[]`.
