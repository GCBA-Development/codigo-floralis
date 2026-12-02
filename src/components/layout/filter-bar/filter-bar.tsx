import * as React from "react"

import { cn } from "@/lib/utils"

export type FilterBarSlot = "root" | "controls" | "chips" | "aside" | "actions"

export type FilterBarVariant = "card" | "bar"

export type FilterBarProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Los controles de filtro (selects, inputs, segmented controls...). */
  children?: React.ReactNode
  /** Acciones a la derecha (p. ej. un botón de buscar). */
  actions?: React.ReactNode
  /** Chips de filtros activos. Van en la misma fila si entran y bajan si no; sin chips no se reserva ninguna fila. */
  chips?: React.ReactNode
  /** Texto meta a la derecha (ej. "Último mes cargado: Octubre"), antes de `actions`. */
  aside?: React.ReactNode
  /** `card` (default): tarjeta redondeada con sombra. `bar`: banda de ancho completo, fondo blanco y borde inferior hairline. */
  variant?: FilterBarVariant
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
export function FilterBar({ children, actions, aside, variant = "card", chips, sticky = true, top = 0, classNames, className, style, ...props }: FilterBarProps) {
  const isBar = variant === "bar"
  const hasAside = hasContent(aside)
  return (
    <div
      data-slot="filter-bar"
      data-variant={variant}
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-2",
        isBar
          ? "w-full border-b border-(--hairline) bg-card px-6 py-3"
          : "rounded-xl border border-border bg-card px-3 py-2 shadow-(--shadow-surface)",
        sticky && "sticky z-20",
        sticky && !isBar && "bg-card/85 backdrop-blur-md",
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
      {hasAside ? (
        <div data-slot="filter-bar-aside" className={cn("ml-auto text-xs text-muted-foreground", classNames?.aside)}>
          {aside}
        </div>
      ) : null}
      {hasContent(actions) ? (
        <div data-slot="filter-bar-actions" className={cn("flex items-center gap-2", !hasAside && "ml-auto", classNames?.actions)}>
          {actions}
        </div>
      ) : null}
    </div>
  )
}

export type FilterBarFieldProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Rótulo del campo: 10px, mayúsculas, con tracking ancho. */
  label: React.ReactNode
  /** `id` del control que etiqueta; sin él el rótulo es solo visual. */
  htmlFor?: string
  children: React.ReactNode
}

/** Campo de un filtro: rótulo pequeño en mayúsculas sobre el control. */
export function FilterBarField({ label, htmlFor, children, className, ...props }: FilterBarFieldProps) {
  return (
    <div data-slot="filter-bar-field" className={cn("flex flex-col gap-1", className)} {...props}>
      <label htmlFor={htmlFor} className="text-[10px] leading-none font-semibold tracking-[0.12em] text-muted-foreground uppercase">
        {label}
      </label>
      {children}
    </div>
  )
}
