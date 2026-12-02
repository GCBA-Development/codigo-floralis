"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { nextSegmentIndex } from "./segmented-control.logic"

export type SegmentedControlOption<T extends string> = { value: T; label: React.ReactNode }

export type SegmentedControlSlot = "root" | "option"

type SegmentedControlSize = "sm" | "md" | "lg"

const SIZE_CLASSES: Record<SegmentedControlSize, string> = {
  sm: "h-6 px-2.5 text-s6",
  md: "h-7 px-3 text-s6",
  lg: "h-8 px-4 text-s5",
}

export type SegmentedControlProps<T extends string> = Omit<
  React.ComponentProps<"div">,
  "children" | "onChange" | "defaultValue"
> & {
  options: readonly SegmentedControlOption<T>[]
  value: T
  onValueChange: (value: T) => void
  size?: SegmentedControlSize
  /** Clases por parte; se fusionan con `cn`, así que ganan sobre las de la librería. `option` aplica a cada segmento. */
  classNames?: Partial<Record<SegmentedControlSlot, string>>
}

/*
  Grupo de radio (role="radiogroup" / "radio"): un solo segmento entra en el orden de tabulación
  (el elegido) y las flechas mueven y seleccionan, igual que `RadioGroup`. Se pasa `aria-label`
  o `aria-labelledby` al grupo para darle nombre.
  shortcut: sin opciones deshabilitadas; si hace falta, saltearlas en `nextSegmentIndex`.
*/
export function SegmentedControl<T extends string>({
  options,
  value,
  onValueChange,
  size = "md",
  classNames,
  className,
  onKeyDown,
  ...props
}: SegmentedControlProps<T>) {
  const optionRefs = React.useRef<(HTMLButtonElement | null)[]>([])
  const selectedIndex = options.findIndex((option) => option.value === value)

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    const next = nextSegmentIndex(options.length, selectedIndex, event.key)
    if (next === null) return
    event.preventDefault()
    onValueChange(options[next].value)
    optionRefs.current[next]?.focus()
  }

  return (
    <div
      role="radiogroup"
      data-slot="segmented-control"
      className={cn("inline-flex items-center gap-0.5 rounded-lg bg-muted p-0.5", classNames?.root, className)}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {options.map((option, index) => {
        const isSelected = index === selectedIndex
        return (
          <button
            key={option.value}
            ref={(node) => {
              optionRefs.current[index] = node
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={isSelected || (selectedIndex === -1 && index === 0) ? 0 : -1}
            data-slot="segmented-control-option"
            onClick={() => onValueChange(option.value)}
            className={cn(
              "inline-flex items-center justify-center rounded-md font-medium whitespace-nowrap text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 aria-checked:bg-card aria-checked:text-foreground aria-checked:ring-1 aria-checked:ring-(--hairline) motion-reduce:transition-none",
              SIZE_CLASSES[size],
              classNames?.option,
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
