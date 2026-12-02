import * as React from "react"

import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"
export type SummaryStat = { label: string; value: string; subtitle: string }

export type StatCardSlot = "root" | "icon" | "label" | "value" | "subtitle"

const DEFAULT_LABEL_PLACEHOLDER = "Cargando"
const DEFAULT_SUBTITLE_PLACEHOLDER = "Cargando datos"

type StatCardProps = SummaryStat &
  Omit<React.ComponentProps<"div">, "children"> & {
    loading?: boolean
    featured?: boolean
    /** Reserva el ancho del rótulo mientras se desconoce (`label` vacío con `loading`); se ve enmascarado. */
    labelPlaceholder?: string
    /** Reserva el ancho del subtítulo mientras se desconoce (`subtitle` vacío con `loading`); se ve enmascarado. */
    subtitlePlaceholder?: string
    /** Ícono opcional a la izquierda del rótulo (decorativo: se oculta a lectores de pantalla). */
    icon?: React.ReactNode
    /** Clases por parte; se fusionan con `cn`, así que ganan sobre las de la librería. */
    classNames?: Partial<Record<StatCardSlot, string>>
  }

/*
  Misma idea que `KpiCard`: el estado de carga enmascara el valor en su lugar
  en vez de reemplazarlo por un bloque, así el alto no cambia al llegar los datos.
  Los textos se ven siempre: `label` y `subtitle` sólo se enmascaran cuando vienen
  vacíos (dependen del dato y todavía no se conocen); el ancho lo reservan
  `labelPlaceholder` / `subtitlePlaceholder`, que manda quien usa la card.

  Misma superficie plana que `KpiCard` (borde de 1px, sin sombra). `featured` escala el número
  para crear jerarquía (un protagonista + secundarios).
*/
export function StatCard({
  label,
  value,
  subtitle,
  loading = false,
  featured = false,
  labelPlaceholder = DEFAULT_LABEL_PLACEHOLDER,
  subtitlePlaceholder = DEFAULT_SUBTITLE_PLACEHOLDER,
  icon,
  classNames,
  className,
  ...props
}: StatCardProps) {
  const labelLoading = loading && !label
  const subtitleLoading = loading && !subtitle
  return (
    <div
      data-slot="stat-card"
      className={cn(
        "@container flex min-w-0 flex-col gap-1.5 rounded-xl border border-border bg-card px-4 py-3 text-card-foreground",
        classNames?.root,
        className,
      )}
      {...props}
    >
      <div className="flex items-start gap-2">
        {icon ? (
          <span aria-hidden data-slot="stat-card-icon" className={cn("mt-px shrink-0 text-muted-foreground [&_svg]:size-4", classNames?.icon)}>
            {icon}
          </span>
        ) : null}
        <Text as="span" variant="caption" data-slot="stat-card-label" className={classNames?.label} loading={labelLoading}>
          {labelLoading ? labelPlaceholder : label}
        </Text>
      </div>
      <Text
        as="span"
        variant="number"
        data-slot="stat-card-value"
        className={cn(
          "block whitespace-nowrap leading-none tracking-tight tabular-nums",
          featured ? "text-[clamp(1.75rem,12cqw,3rem)] font-bold" : "text-[clamp(1.125rem,13cqw,1.75rem)] font-semibold",
          classNames?.value,
        )}
        loading={loading}
      >
        {value}
      </Text>
      <Text as="span" variant="muted" data-slot="stat-card-subtitle" className={classNames?.subtitle} loading={subtitleLoading}>
        {subtitleLoading ? subtitlePlaceholder : subtitle}
      </Text>
    </div>
  )
}
