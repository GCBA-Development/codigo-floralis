---
"@gcba-development/codigo-floralis": minor
---

Sistema visual más plano y consistente, y componentes personalizables.

- Escala de radios coherente: `--radius-2xl` (1.25rem) ahora es mayor que `--radius-xl` (1rem). Cambia el radio de varios componentes.
- `KpiCard` y `StatCard`: superficie plana con borde, rótulo en minúscula de 12px y el principal se destaca por tamaño, sin el degradado oscuro.
- `Table` y `BreakdownTable`: texto mínimo de 12px, encabezado claro sin mayúsculas y columnas numéricas con `numeric`.
- Nuevos: `EmptyState`, `ErrorState`, `SegmentedControl`, `ProgressBar` y `FilterBar`.
- Contrato de personalización en los componentes tocados y nuevos: `className` y `style` en la raíz, `classNames` por parte, props nativas y `data-slot` en cada parte.

Sin props eliminadas ni renombradas. Cambios de DOM: el sufijo de `KpiCard` y el texto de `Chip` van en un `<span>`.
