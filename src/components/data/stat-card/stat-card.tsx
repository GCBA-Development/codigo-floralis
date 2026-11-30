import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"
export type SummaryStat = { label: string; value: string; subtitle: string }

const DEFAULT_LABEL_PLACEHOLDER = "Cargando"
const DEFAULT_SUBTITLE_PLACEHOLDER = "Cargando datos"

type StatCardProps = SummaryStat & {
  loading?: boolean
  featured?: boolean
  /** Reserva el ancho del rótulo mientras se desconoce (`label` vacío con `loading`); se ve enmascarado. */
  labelPlaceholder?: string
  /** Reserva el ancho del subtítulo mientras se desconoce (`subtitle` vacío con `loading`); se ve enmascarado. */
  subtitlePlaceholder?: string
}

/*
  Misma idea que `KpiCard`: el estado de carga enmascara el valor en su lugar
  en vez de reemplazarlo por un bloque, así el alto no cambia al llegar los datos.
  Los textos se ven siempre: `label` y `subtitle` sólo se enmascaran cuando vienen
  vacíos (dependen del dato y todavía no se conocen); el ancho lo reservan
  `labelPlaceholder` / `subtitlePlaceholder`, que manda quien usa la card.

  Ya no es una card: es una columna abierta dentro de una banda de indicadores.
  `featured` escala el número para crear jerarquía (un protagonista + secundarios).
*/
export function StatCard({
  label,
  value,
  subtitle,
  loading = false,
  featured = false,
  labelPlaceholder = DEFAULT_LABEL_PLACEHOLDER,
  subtitlePlaceholder = DEFAULT_SUBTITLE_PLACEHOLDER,
}: StatCardProps) {
  const labelLoading = loading && !label
  const subtitleLoading = loading && !subtitle
  return (
    <div className="@container flex min-w-0 flex-col gap-1.5">
      <Text as="span" variant="muted" className="font-semibold uppercase tracking-[0.12em] text-s7" loading={labelLoading}>
        {labelLoading ? labelPlaceholder : label}
      </Text>
      <Text
        as="span"
        variant="number"
        className={cn(
          "block whitespace-nowrap font-bold leading-none tracking-tight tabular-nums",
          featured ? "text-[clamp(1.75rem,12cqw,3.5rem)]" : "text-[clamp(1rem,13cqw,2rem)]"
        )}
        loading={loading}
      >
        {value}
      </Text>
      <Text as="span" variant="muted" className="text-s6" loading={subtitleLoading}>
        {subtitleLoading ? subtitlePlaceholder : subtitle}
      </Text>
    </div>
  )
}
