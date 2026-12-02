import * as React from "react"

import { cn } from "@/lib/utils"

export type KpiStripSlot = "root" | "grid"

export type KpiStripProps = React.ComponentProps<"div"> & {
  /** `KpiCard` hijos (con `tone` para el estilo de tablero). */
  children: React.ReactNode
  /** Clases por parte; se fusionan con `cn`, así que ganan sobre las de la librería. */
  classNames?: Partial<Record<KpiStripSlot, string>>
}

/*
  Los divisores son el borde izquierdo de cada card. La grilla se corre 1px a la izquierda dentro de un contenedor con
  overflow-hidden: el borde de la primera columna queda fuera de vista, sea cual sea el corte de filas.
*/
const FLAT_CHILD_CLASSES =
  "[&>[data-slot=kpi-card]]:rounded-none [&>[data-slot=kpi-card]]:border-y-0 [&>[data-slot=kpi-card]]:border-r-0 [&>[data-slot=kpi-card]]:border-l [&>[data-slot=kpi-card]]:border-(--hairline) [&>[data-slot=kpi-card]]:bg-transparent [&>[data-slot=kpi-card]]:p-4"

/** Una sola card con los indicadores en fila: 2 columnas en mobile y `auto-fit` desde `md`. */
export function KpiStrip({ children, classNames, className, ...props }: KpiStripProps) {
  return (
    <div
      data-slot="kpi-strip"
      className={cn("overflow-hidden rounded border border-border bg-card text-card-foreground", classNames?.root, className)}
      {...props}
    >
      <div
        data-slot="kpi-strip-grid"
        className={cn(
          "-ml-px grid grid-cols-2 md:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]",
          FLAT_CHILD_CLASSES,
          classNames?.grid,
        )}
      >
        {children}
      </div>
    </div>
  )
}
