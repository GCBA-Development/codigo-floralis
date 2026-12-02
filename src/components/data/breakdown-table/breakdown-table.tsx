"use client"

import * as React from "react"
import { useMemo, useState } from "react"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableSortableHead } from "@/components/data/table"
import { Skeleton } from "@/components/ui/skeleton"
import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"

import { breakdownTotal } from "./breakdown-total"

export type BreakdownItem = { label: string; value: number }

export type BreakdownTableSlot =
  | "root"
  | "table"
  | "header"
  | "headerCell"
  | "row"
  | "cell"
  | "rank"
  | "label"
  | "value"
  | "bar"
  | "barFill"
  | "share"

type SortKey = "label" | "value"
type SortDirection = "asc" | "desc"

type BreakdownTableProps = Omit<React.ComponentProps<"div">, "children"> & {
  items: BreakdownItem[]
  /** Encabezado de la primera columna (ej. "Solicitud"). */
  labelHeader: string
  /** Cuántas filas se muestran. */
  limit: number
  loading?: boolean
  /**
   * Total real del desglose, cuando `items` es sólo un top N. Si se omite, la
   * participación se calcula sobre la suma de `items`.
   */
  total?: number
  /** Clases por parte; se fusionan con `cn`, así que ganan sobre las de la librería. `header` es el `<thead>`, `headerCell` cada `<th>`, `cell` cada `<td>`. */
  classNames?: Partial<Record<BreakdownTableSlot, string>>
}

const formatShare = (share: number) => `${(share * 100).toLocaleString("es-AR", { maximumFractionDigits: 1 })}%`

/**
 * Tabla ordenable de un desglose. Cada fila muestra su participación sobre el
 * total (`total` si se pasa, si no la suma de TODOS los ítems, no sólo los
 * visibles) con una barra proporcional, así se lee el peso relativo sin
 * comparar números a ojo.
 */
export function BreakdownTable({
  items,
  labelHeader,
  limit,
  loading = false,
  total: totalProp,
  classNames,
  className,
  ...props
}: BreakdownTableProps) {
  const [sort, setSort] = useState<{ key: SortKey; direction: SortDirection }>({ key: "value", direction: "desc" })

  const total = useMemo(() => breakdownTotal(items, totalProp), [items, totalProp])

  const rows = useMemo(() => {
    const sorted = [...items].sort((a, b) => {
      const comparison = sort.key === "label" ? a.label.localeCompare(b.label) : a.value - b.value
      return sort.direction === "asc" ? comparison : -comparison
    })
    return sorted.slice(0, limit)
  }, [items, sort, limit])

  function toggleSort(key: SortKey) {
    setSort((prev) =>
      prev.key === key ? { key, direction: prev.direction === "asc" ? "desc" : "asc" } : { key, direction: "desc" },
    )
  }

  const cellClass = cn("py-2.5", classNames?.cell)

  return (
    <div
      data-slot="breakdown-table"
      aria-busy={loading || undefined}
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card transition-opacity duration-200",
        loading && "opacity-60",
        classNames?.root,
        className,
      )}
      {...props}
    >
      <Table className="text-s5" classNames={{ table: classNames?.table }}>
        <TableHeader className={classNames?.header}>
          <TableRow className={classNames?.row}>
            <TableSortableHead
              className={classNames?.headerCell}
              sorted={sort.key === "label" ? sort.direction : "none"}
              onSort={() => toggleSort("label")}
            >
              {labelHeader}
            </TableSortableHead>
            <TableSortableHead
              align="right"
              className={classNames?.headerCell}
              sorted={sort.key === "value" ? sort.direction : "none"}
              onSort={() => toggleSort("value")}
            >
              Cantidad
            </TableSortableHead>
            <TableHead className={cn("hidden w-44 sm:table-cell", classNames?.headerCell)}>Participación</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* Sin datos todavía: `limit` filas de skeleton con el alto de una fila real, así la tabla no crece al llegar. */}
          {loading && items.length === 0
            ? Array.from({ length: limit }, (_, index) => (
                <TableRow key={index} className={cn("hover:bg-transparent", classNames?.row)}>
                  <TableCell className={cn("w-full max-w-0", cellClass)}>
                    <div className="flex items-center gap-2.5">
                      <Skeleton className="size-5 shrink-0 rounded-md" />
                      <Skeleton className="h-4 w-2/3" />
                    </div>
                  </TableCell>
                  <TableCell numeric className={cellClass}>
                    <Skeleton className="ml-auto h-4 w-8" />
                  </TableCell>
                  <TableCell className={cn("hidden sm:table-cell", cellClass)}>
                    <Skeleton className="h-4 w-full" />
                  </TableCell>
                </TableRow>
              ))
            : null}
          {rows.map((item, index) => {
            const share = total > 0 ? item.value / total : 0
            const isTop = index === 0
            return (
              <TableRow
                key={item.label}
                className={cn("hover:bg-muted/60", isTop && "bg-muted/40", classNames?.row)}
              >
                <TableCell className={cn("w-full max-w-0", cellClass)} title={item.label}>
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden
                      data-slot="breakdown-table-rank"
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-md text-s6 font-semibold tabular-nums",
                        isTop ? "bg-secondary text-secondary-foreground" : "bg-muted text-secondary",
                        classNames?.rank,
                      )}
                    >
                      {index + 1}
                    </span>
                    <span data-slot="breakdown-table-label" className={cn("truncate", isTop && "font-medium text-primary", classNames?.label)}>
                      {item.label}
                    </span>
                  </div>
                </TableCell>
                <TableCell
                  numeric
                  data-slot="breakdown-table-value"
                  className={cn(cellClass, "font-semibold text-number-highlight", classNames?.value)}
                >
                  {item.value.toLocaleString("es-AR")}
                </TableCell>
                <TableCell className={cn("hidden sm:table-cell", cellClass)}>
                  <div className="flex items-center gap-2">
                    <div data-slot="breakdown-table-bar" className={cn("h-1.5 flex-1 overflow-hidden rounded-full bg-muted", classNames?.bar)}>
                      <div
                        data-slot="breakdown-table-bar-fill"
                        className={cn(
                          "h-full rounded-full bg-secondary transition-[width] duration-500 ease-out motion-reduce:transition-none",
                          classNames?.barFill,
                        )}
                        style={{ width: `${share * 100}%` }}
                      />
                    </div>
                    <Text as="span" variant="muted" data-slot="breakdown-table-share" className={cn("w-10 text-right tabular-nums", classNames?.share)}>
                      {formatShare(share)}
                    </Text>
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
