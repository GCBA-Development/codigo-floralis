import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { AlertCircleIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"

export type ErrorStateSlot = "root" | "icon" | "title" | "description" | "action"

export type ErrorStateProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Reemplaza el ícono por defecto; decorativo, se oculta a lectores de pantalla. */
  icon?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Si se pasa, aparece el botón de reintento. */
  onRetry?: () => void
  retryLabel?: string
  /** Clases por parte; se fusionan con `cn`, así que ganan sobre las de la librería. */
  classNames?: Partial<Record<ErrorStateSlot, string>>
}

/** Mismo layout que `EmptyState`, con `role="alert"` para que se anuncie cuando aparece. */
export function ErrorState({
  icon,
  title = "No se pudo cargar la información",
  description,
  onRetry,
  retryLabel = "Reintentar",
  classNames,
  className,
  ...props
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      data-slot="error-state"
      className={cn("flex flex-col items-center justify-center gap-1.5 px-4 py-8 text-center", classNames?.root, className)}
      {...props}
    >
      <span aria-hidden data-slot="error-state-icon" className={cn("mb-1 text-destructive [&_svg]:size-6", classNames?.icon)}>
        {icon ?? <HugeiconsIcon icon={AlertCircleIcon} />}
      </span>
      <Text as="p" variant="body" data-slot="error-state-title" className={cn("font-medium", classNames?.title)}>
        {title}
      </Text>
      {description ? (
        <Text as="p" variant="muted" data-slot="error-state-description" className={cn("max-w-sm", classNames?.description)}>
          {description}
        </Text>
      ) : null}
      {onRetry ? (
        <div data-slot="error-state-action" className={cn("mt-2", classNames?.action)}>
          <Button type="button" variant="tertiary" size="sm" onClick={onRetry}>
            {retryLabel}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
