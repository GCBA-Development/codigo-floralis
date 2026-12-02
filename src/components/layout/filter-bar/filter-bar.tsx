import * as React from "react"

import { cn } from "@/lib/utils"

export type FilterBarSlot = "root" | "controls" | "chips" | "actions"

export type FilterBarProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Los controles de filtro (selects, inputs, segmented controls...). */
  children?: React.ReactNode
  /** Acciones a la derecha (p. ej. un botón de buscar). */
  actions?: React.ReactNode
  /** Chips de filtros activos. Van en la misma fila si entran y bajan si no; sin chips no se reserva ninguna fila. */
  chips?: React.ReactNode
  /** Queda fijada arriba al hacer scroll. */
  sticky?: boolean
  /** Separación respecto del borde superior cuando `sticky` (número = px, o cualquier valor CSS). */
  top?: number | string
  /** Clases por parte; se fusionan con `cn`, así que ganan sobre las de la librería. */
  classNames?: Partial<Record<FilterBarSlot, string>>
}

// `toArray` descarta null, undefined y booleanos, así que `chips={[]}` o `chips={cond && ...}` no cuentan.
const hasContent = (node: React.ReactNode) => React.Children.toArray(node).length > 0

/** Contenedor de filtros compacto. Sólo maqueta: no sabe nada de qué se filtra ni cómo. */
export function FilterBar({ children, actions, chips, sticky = true, top = 0, classNames, className, style, ...props }: FilterBarProps) {
  return (
    <div
      data-slot="filter-bar"
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-border bg-card px-3 py-2 shadow-(--shadow-surface)",
        sticky && "sticky z-20 bg-card/85 backdrop-blur-md",
        classNames?.root,
        className,
      )}
      style={sticky ? { top, ...style } : style}
      {...props}
    >
      <div data-slot="filter-bar-controls" className={cn("flex flex-wrap items-center gap-2", classNames?.controls)}>
        {children}
      </div>
      {hasContent(chips) ? (
        <div data-slot="filter-bar-chips" className={cn("flex min-w-0 flex-wrap items-center gap-1.5", classNames?.chips)}>
          {chips}
        </div>
      ) : null}
      {hasContent(actions) ? (
        <div data-slot="filter-bar-actions" className={cn("ml-auto flex items-center gap-2", classNames?.actions)}>
          {actions}
        </div>
      ) : null}
    </div>
  )
}
