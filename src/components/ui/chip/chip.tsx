"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

export type ChipSlot = "root" | "label" | "icon"

type ChipProps = Omit<React.ComponentProps<"button">, "children" | "onClick"> & {
  label: string
  onRemove: () => void
  /** Clases por parte; se fusionan con `cn`, así que ganan sobre las de la librería. */
  classNames?: Partial<Record<ChipSlot, string>>
}

/** Chip removible para mostrar un filtro activo — ver uso en `dashboard-filters-card.tsx` y `reclamos-page-client.tsx`. */
export function Chip({ label, onRemove, classNames, className, ...props }: ChipProps) {
  return (
    <button
      type="button"
      data-slot="chip"
      onClick={onRemove}
      className={cn(
        "group flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-s6 font-medium text-foreground transition-colors hover:bg-muted/70",
        classNames?.root,
        className,
      )}
      {...props}
    >
      <span data-slot="chip-label" className={classNames?.label}>
        {label}
      </span>
      <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} data-slot="chip-icon" className={cn("size-3", classNames?.icon)} />
    </button>
  )
}
