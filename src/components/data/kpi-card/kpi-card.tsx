import * as React from "react"

import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"
export type Kpi = { label: string; value: number; suffix?: string }

export type KpiCardSlot = "root" | "icon" | "label" | "value" | "suffix"

type KpiCardProps = Kpi &
  Omit<React.ComponentProps<"div">, "children"> & {
    loading?: boolean
    /** `primary` es la cifra principal del módulo (valor más grande y más pesado); `secondary` las demás. */
    variant?: "primary" | "secondary"
    /**
     * Texto que reserva el ancho del rótulo mientras se desconoce (`label` vacío con `loading`); se ve enmascarado.
     * Conviene uno de largo parecido al real (p. ej. "Prestación con más casos").
     */
    labelPlaceholder?: string
    /** Ícono opcional a la izquierda del rótulo (decorativo: se oculta a lectores de pantalla). */
    icon?: React.ReactNode
    /** Clases por parte; se fusionan con `cn`, así que ganan sobre las de la librería. */
    classNames?: Partial<Record<KpiCardSlot, string>>
  }

/*
  No hay dos geometrías: hay una sola. Con `loading`, el valor se enmascara
  en su lugar conservando su texto, así que el alto de la card no puede cambiar
  al llegar los datos. `label` suele envolver a dos líneas dentro de `min-w-40`
  ("Total de intervenciones"), y eso es justo lo que un skeleton de alto fijo
  no puede replicar.
*/
const DEFAULT_LABEL_PLACEHOLDER = "Cargando"

/*
  El rótulo se ve siempre, también cargando: sólo se enmascara si viene vacío (un rótulo que sale del dato,
  como "la prestación con más ejecución", y todavía no se conoce).
*/
export function KpiCard({
  label,
  value,
  suffix,
  loading = false,
  variant = "secondary",
  labelPlaceholder = DEFAULT_LABEL_PLACEHOLDER,
  icon,
  classNames,
  className,
  ...props
}: KpiCardProps) {
  const isHighlight = variant === "primary"
  const labelLoading = loading && !label

  return (
    <div
      data-slot="kpi-card"
      className={cn(
        "@container flex min-w-40 flex-1 flex-col justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-card-foreground",
        isHighlight && "md:flex-[1.4]",
        classNames?.root,
        className,
      )}
      {...props}
    >
      <div className="flex items-start gap-2">
        {icon ? (
          <span aria-hidden data-slot="kpi-card-icon" className={cn("mt-px shrink-0 text-muted-foreground [&_svg]:size-4", classNames?.icon)}>
            {icon}
          </span>
        ) : null}
        <Text
          as="span"
          variant="caption"
          data-slot="kpi-card-label"
          title={label || undefined}
          className={cn("line-clamp-2", classNames?.label)}
          loading={labelLoading}
        >
          {labelLoading ? labelPlaceholder : label}
        </Text>
      </div>
      <Text
        as="span"
        variant="number"
        data-slot="kpi-card-value"
        className={cn(
          "block whitespace-nowrap leading-none tracking-tight tabular-nums",
          isHighlight ? "text-[clamp(1.5rem,14cqw,2.25rem)] font-bold" : "text-[clamp(1.125rem,11cqw,1.5rem)] font-semibold",
          classNames?.value,
        )}
        loading={loading}
      >
        {value.toLocaleString("es-AR")}
        {suffix ? (
          <span data-slot="kpi-card-suffix" className={classNames?.suffix}>
            {suffix}
          </span>
        ) : null}
      </Text>
    </div>
  )
}
