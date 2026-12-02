import * as React from "react"

import { cn } from "@/lib/utils"
import { Text } from "@/components/ui/text"

// `rounded-2xl` (1.25rem) es lo más cercano al 1.5rem que tenía la card antes de ordenar la escala de radios.
export type CardVariant = "default" | "flat"

type CardProps = React.ComponentProps<"div"> & {
  /** `flat`: sin sombra, borde de 1px y radio de 4px; sin padding propio (lo ponen `CardHeader` y `CardContent`). */
  variant?: CardVariant
}

const CARD_VARIANT_CLASSES: Record<CardVariant, string> = {
  default: "gap-2 rounded-2xl p-3 shadow-(--shadow-surface) ring-1 ring-(--hairline)",
  flat: "gap-0 overflow-hidden rounded border border-border",
}

function Card({ variant = "default", className, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      data-variant={variant}
      className={cn("flex flex-col bg-card text-card-foreground", CARD_VARIANT_CLASSES[variant], className)}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <Text
      as="h3"
      variant="header"
      data-slot="card-title"
      className={cn(className)}
      {...props}
    />
  )
}

export type CardHeaderTone = "default" | "navy"

type CardHeaderProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  /** Bajada al lado del título (blanco al 60 % en `navy`). */
  description?: React.ReactNode
  /** Acciones a la derecha (ej. un botón chico). */
  actions?: React.ReactNode
  /** `navy`: franja superior navy con título blanco de 14px. */
  tone?: CardHeaderTone
}

const CARD_HEADER_TONE_CLASSES: Record<CardHeaderTone, { root: string; title: string; description: string }> = {
  default: { root: "text-foreground", title: "text-primary", description: "text-muted-foreground" },
  navy: { root: "bg-banner text-banner-foreground", title: "text-banner-foreground", description: "text-banner-foreground/60" },
}

/** Encabezado de card: título, bajada y acciones en una fila. Pensado para `Card variant="flat"`. */
function CardHeader({ title, description, actions, tone = "default", className, ...props }: CardHeaderProps) {
  const toneClasses = CARD_HEADER_TONE_CLASSES[tone]
  return (
    <div
      data-slot="card-header"
      data-tone={tone}
      className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5", toneClasses.root, className)}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <h3 data-slot="card-header-title" className={cn("text-sm font-bold", toneClasses.title)}>
          {title}
        </h3>
        {description ? (
          <span data-slot="card-header-description" className={cn("text-xs", toneClasses.description)}>
            {description}
          </span>
        ) : null}
      </div>
      {actions ? (
        <div data-slot="card-header-actions" className="flex shrink-0 items-center gap-2">
          {actions}
        </div>
      ) : null}
    </div>
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    // En una card plana el padding vive acá, porque la card no tiene el suyo y el header va a sangre.
    <div data-slot="card-content" className={cn("in-data-[variant=flat]:p-4", className)} {...props} />
  )
}

export { Card, CardHeader, CardTitle, CardContent }
