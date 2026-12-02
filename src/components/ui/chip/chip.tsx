"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

export type ChipSlot = "root" | "label" | "icon" | "swatch"

type ChipProps = Omit<React.ComponentProps<"button">, "children" | "onClick"> & {
  label: string
  onRemove: () => void
  /** Color (cualquier valor CSS) del cuadradito de 10px a la izquierda del rótulo; el color identifica la categoría. */
  swatch?: string
  /**
   * Modo selección (chips de filtro con toggle): navy lleno cuando es `true`, sin ícono de quitar y con `aria-pressed`.
   * `onRemove` actúa como toggle. Sin definir, el chip es removible como siempre.
   */
  selected?: boolean
  /** Clases por parte; se fusionan con `cn`, así que ganan sobre las de la librería. */
  classNames?: Partial<Record<ChipSlot, string>>
}

/** Chip removible para mostrar un filtro activo — ver uso en `dashboard-filters-card.tsx` y `reclamos-page-client.tsx`. */
export function Chip({ label, onRemove, swatch, selected, classNames, className, ...props }: ChipProps) {
  const isSelectable = selected !== undefined
  return (
    <button
      type="button"
      data-slot="chip"
      aria-pressed={isSelectable ? selected : undefined}
      onClick={onRemove}
      className={cn(
        "group flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-s6 font-medium text-foreground transition-colors hover:bg-muted/70",
        selected && "bg-selected text-selected-foreground hover:bg-selected/90",
        classNames?.root,
        className,
      )}
      {...props}
    >
      {swatch ? (
        <span
          aria-hidden
          data-slot="chip-swatch"
          style={{ backgroundColor: swatch }}
          className={cn("mr-0.5 size-2.5 shrink-0 rounded-[2px]", classNames?.swatch)}
        />
      ) : null}
      <span data-slot="chip-label" className={classNames?.label}>
        {label}
      </span>
      {isSelectable ? null : (
        <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} data-slot="chip-icon" className={cn("size-3", classNames?.icon)} />
      )}
    </button>
  )
}
