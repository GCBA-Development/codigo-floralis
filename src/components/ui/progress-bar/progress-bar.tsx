import * as React from "react"

import { cn } from "@/lib/utils"

import { clampProgress, progressPercent } from "./progress-bar.logic"

export type ProgressBarSlot = "root" | "fill"

type ProgressBarTone = "default" | "success" | "warning" | "destructive"
type ProgressBarSize = "sm" | "md" | "lg"

const TONE_CLASSES: Record<ProgressBarTone, string> = {
  default: "bg-secondary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
}

const SIZE_CLASSES: Record<ProgressBarSize, string> = {
  sm: "h-1",
  md: "h-1.5",
  lg: "h-2.5",
}

export type ProgressBarProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Fracción entre 0 y 1 (0.4 = 40 %). Se acota a ese rango. */
  value: number
  tone?: ProgressBarTone
  size?: ProgressBarSize
  /** Nombre accesible de la barra (qué se está midiendo). */
  label?: string
  /** Clases por parte; se fusionan con `cn`, así que ganan sobre las de la librería. */
  classNames?: Partial<Record<ProgressBarSlot, string>>
}

export function ProgressBar({ value, tone = "default", size = "md", label, classNames, className, ...props }: ProgressBarProps) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progressPercent(value)}
      data-slot="progress-bar"
      className={cn("w-full overflow-hidden rounded-full bg-muted", SIZE_CLASSES[size], classNames?.root, className)}
      {...props}
    >
      <div
        data-slot="progress-bar-fill"
        className={cn(
          "h-full rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none",
          TONE_CLASSES[tone],
          classNames?.fill,
        )}
        style={{ width: `${clampProgress(value) * 100}%` }}
      />
    </div>
  )
}
