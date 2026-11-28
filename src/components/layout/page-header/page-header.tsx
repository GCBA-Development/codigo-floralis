import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"
import {
  DEFAULT_MAX_VISIBLE_ACTIONS,
  PageHeaderDesktopActions,
  PageHeaderMobileActions,
  type PageHeaderAction,
} from "./page-header-actions"

export type { PageHeaderAction }

export interface PageHeaderProps {
  /** Contenido opcional a la izquierda (botón volver, ícono, badge). Se alinea con el título. */
  start?: React.ReactNode
  title: React.ReactNode
  /** Texto o contenido bajo el título (ej. una línea de estado con un link). */
  subtitle?: React.ReactNode
  /** Contenido custom a la derecha que no sea una lista de botones. En mobile baja a una fila propia de ancho completo. */
  end?: React.ReactNode
  /**
   * Acciones como datos. En desktop se muestran como botones (hasta `maxVisibleActions`) o en un menú "Acciones";
   * en mobile siempre en un menú de un botón ícono.
   * BREAKING: antes era un `ReactNode` deprecado; para contenido custom usá `end`.
   */
  actions?: readonly PageHeaderAction[]
  /** Máximo de acciones que se muestran como botones en desktop. Default 2. */
  maxVisibleActions?: number
  /** Etiqueta pequeña sobre el título (ej. "Panel general"). Solo en `size="lg"`. */
  eyebrow?: string
  /**
   * `md` (default): encabezado de las pantallas de gestión. `lg`: portadas o pantallas de presentación.
   * `"compact"` y `"large"` están deprecados: usá `"md"` y `"lg"`.
   */
  size?: "md" | "lg" | "compact" | "large"
}

export function PageHeader({
  start,
  title,
  subtitle,
  end,
  actions,
  maxVisibleActions = DEFAULT_MAX_VISIBLE_ACTIONS,
  eyebrow,
  size = "md",
}: PageHeaderProps) {
  const large = size === "lg" || size === "large"
  const hasActions = actions !== undefined && actions.length > 0
  // Misma altura de línea que el h1: centra start y acciones con la primera línea del título aunque haya subtítulo.
  const lineBox = large ? "h-[1.25em] text-s1" : "h-[1.33em] text-s2"
  return (
    <header
      className={cn(
        // Encabezado editorial: título alineado a la izquierda, acciones a la derecha y una línea fina que cierra el bloque.
        "flex flex-wrap items-start gap-x-4 gap-y-3 border-b border-(--hairline)",
        large ? "rise-in gap-x-6 pb-6" : "pb-5"
      )}
    >
      {start ? <div className={cn("flex shrink-0 items-center", lineBox)}>{start}</div> : null}
      <div className={cn("flex min-w-0 flex-1 basis-0 flex-col", large ? "gap-2" : "gap-1.5")}>
        {large && eyebrow ? (
          <span className="text-s7 font-semibold uppercase tracking-[0.16em] text-muted-foreground">{eyebrow}</span>
        ) : null}
        {large ? (
          <Text as="h1" variant="pageTitle" className="text-s1 leading-[1.25] font-bold tracking-[-0.02em] text-balance break-words">
            {title}
          </Text>
        ) : (
          <h1 className="text-s2 leading-[1.33] font-bold tracking-[-0.015em] text-balance break-words text-primary">{title}</h1>
        )}
        {subtitle ? (
          <Text
            as="div"
            variant="subtitle"
            className={cn("text-pretty text-muted-foreground", large ? "max-w-2xl text-s4" : "max-w-3xl text-s5")}
          >
            {subtitle}
          </Text>
        ) : null}
      </div>
      {end ? (
        // En mobile baja a una fila propia de ancho completo; desde md se queda junto a las acciones.
        <div className="order-last flex w-full flex-wrap items-center gap-2 md:order-none md:w-auto md:flex-nowrap">{end}</div>
      ) : null}
      {hasActions ? (
        <>
          <PageHeaderDesktopActions actions={actions} maxVisible={maxVisibleActions} />
          <PageHeaderMobileActions actions={actions} className={cn("flex shrink-0 items-center md:hidden", lineBox)} />
        </>
      ) : null}
    </header>
  )
}
