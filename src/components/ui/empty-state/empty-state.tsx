import * as React from "react"

import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"

export type EmptyStateSlot = "root" | "icon" | "title" | "description" | "action"

export type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Ícono o ilustración chica; es decorativo, se oculta a lectores de pantalla. */
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Acción opcional (típicamente un `Button`). */
  action?: React.ReactNode
  /** Clases por parte; se fusionan con `cn`, así que ganan sobre las de la librería. */
  classNames?: Partial<Record<EmptyStateSlot, string>>
}

/** Estado vacío compacto, centrado en su contenedor: no ocupa la pantalla, se adapta al alto que le dan. */
export function EmptyState({ icon, title, description, action, classNames, className, ...props }: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn("flex flex-col items-center justify-center gap-1.5 px-4 py-8 text-center", classNames?.root, className)}
      {...props}
    >
      {icon ? (
        <span aria-hidden data-slot="empty-state-icon" className={cn("mb-1 text-muted-foreground [&_svg]:size-6", classNames?.icon)}>
          {icon}
        </span>
      ) : null}
      <Text as="p" variant="body" data-slot="empty-state-title" className={cn("font-medium", classNames?.title)}>
        {title}
      </Text>
      {description ? (
        <Text as="p" variant="muted" data-slot="empty-state-description" className={cn("max-w-sm", classNames?.description)}>
          {description}
        </Text>
      ) : null}
      {action ? (
        <div data-slot="empty-state-action" className={cn("mt-2", classNames?.action)}>
          {action}
        </div>
      ) : null}
    </div>
  )
}
