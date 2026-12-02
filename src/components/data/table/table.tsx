"use client"

import * as React from "react"

import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

type SortDirection = "asc" | "desc" | "none"

/** Columna numérica: alineada a la derecha y con cifras de ancho fijo. */
const NUMERIC_CELL = "text-right tabular-nums"

// Encabezado: sentence-case, 12px, sin mayúsculas forzadas ni tracking.
const HEAD_BASE = "h-10 px-4 align-middle text-s6 font-medium whitespace-nowrap text-muted-foreground"

type TableSlot = "root" | "table"

type TableProps = React.ComponentProps<"table"> & {
  /**
   * `root` es el contenedor con scroll horizontal; `table` la `<table>` (igual que `className`).
   * Las partes internas (`TableHeader`, `TableRow`, `TableCell`...) son componentes propios con su `className`.
   */
  classNames?: Partial<Record<TableSlot, string>>
}

function Table({ className, classNames, ...props }: TableProps) {
  return (
    <div data-slot="table-root" className={cn("w-full overflow-x-auto", classNames?.root)}>
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-s6", classNames?.table, className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("border-b border-border bg-muted/40", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("divide-y divide-(--hairline)", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t border-border bg-muted/40 font-medium", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr data-slot="table-row" className={cn("transition-colors duration-150 hover:bg-muted/40 data-[state=selected]:bg-secondary/5", className)} {...props} />
  )
}

function TableHead({
  className,
  numeric = false,
  ...props
}: React.ComponentProps<"th"> & {
  /** Columna numérica: encabezado alineado a la derecha, como sus celdas. */
  numeric?: boolean
}) {
  return (
    <th
      data-slot="table-head"
      className={cn(HEAD_BASE, numeric ? "text-right" : "text-left", className)}
      {...props}
    />
  )
}

type SortableHeadSlot = "button" | "icon"

function TableSortableHead({
  className,
  classNames,
  align = "left",
  sorted = "none",
  onSort,
  children,
  ...props
}: Omit<React.ComponentProps<"th">, "children"> & {
  align?: "left" | "right"
  sorted?: SortDirection
  onSort?: () => void
  children?: React.ReactNode
  /** Clases del botón de orden y de su flecha; `className` va al `<th>`. */
  classNames?: Partial<Record<SortableHeadSlot, string>>
}) {
  return (
    <th
      data-slot="table-head"
      aria-sort={sorted === "none" ? "none" : sorted === "asc" ? "ascending" : "descending"}
      className={cn(HEAD_BASE, align === "right" ? "text-right" : "text-left", className)}
      {...props}
    >
      <button
        type="button"
        data-slot="table-sort-button"
        onClick={onSort}
        className={cn(
          "inline-flex items-center gap-1 rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
          align === "right" && "flex-row-reverse",
          classNames?.button
        )}
      >
        {children}
        <HugeiconsIcon
          icon={ArrowDown01Icon}
          size={12}
          data-slot="table-sort-icon"
          className={cn(
            "transition-transform",
            sorted === "asc" && "rotate-180",
            sorted === "none" && "opacity-30",
            classNames?.icon
          )}
        />
      </button>
    </th>
  )
}

function TableCell({
  className,
  numeric = false,
  ...props
}: React.ComponentProps<"td"> & {
  /** Columna numérica: alineada a la derecha y con `tabular-nums`. */
  numeric?: boolean
}) {
  return (
    <td
      data-slot="table-cell"
      className={cn("px-4 py-3 align-middle text-foreground", numeric && NUMERIC_CELL, className)}
      {...props}
    />
  )
}

export { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableSortableHead, TableCell }
export type { TableProps, TableSlot }
