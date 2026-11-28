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
  // Misma altura de línea que el h1: centra start y acciones con el título aunque haya subtítulo.
  const lineBox = large ? "h-[1.25em] text-s1" : "h-[1.5em] text-s4"
  return (
    <header
      className={cn(
        // Laterales simétricas (1fr) para centrar el título de verdad, pero nunca más angostas que su contenido.
        "grid grid-cols-[minmax(max-content,1fr)_minmax(0,auto)_minmax(max-content,1fr)] items-start",
        large ? "rise-in gap-x-6 gap-y-3 pb-2 pt-1" : "gap-x-4 gap-y-3"
      )}
    >
      <div className={cn("col-start-1 row-start-1 flex items-center justify-self-start", lineBox)}>{start}</div>
      <div className={cn("col-start-2 row-start-1 flex min-w-0 flex-col items-center text-center", large ? "gap-2" : "gap-1")}>
        {large && eyebrow ? (
          <span className="flex items-center gap-2 text-s7 font-semibold uppercase tracking-[0.16em] text-secondary">
            <span aria-hidden className="h-px w-6 bg-secondary/60" />
            {eyebrow}
          </span>
        ) : null}
        {large ? (
          <Text as="h1" variant="pageTitle" className="text-s1 leading-tight font-bold tracking-tight text-balance break-words">
            {title}
          </Text>
        ) : (
          <h1 className="text-s4 leading-[1.5] font-bold tracking-tight text-balance break-words text-primary">{title}</h1>
        )}
        {subtitle ? (
          large ? (
            <Text as="div" variant="subtitle" className="max-w-2xl text-s5 text-balance text-muted-foreground">
              {subtitle}
            </Text>
          ) : (
            <div className="max-w-3xl text-s6 text-balance text-muted-foreground">{subtitle}</div>
          )
        ) : null}
      </div>
      {/* `contents` en mobile: end y el menú se ubican solos en la grilla; desde md se agrupan a la derecha. */}
      <div className="contents md:col-start-3 md:row-start-1 md:flex md:items-start md:gap-2 md:justify-self-end">
        {end ? (
          <div className="col-span-3 row-start-2 flex flex-wrap items-center gap-2 md:col-span-1 md:row-start-auto md:flex-nowrap">
            {end}
          </div>
        ) : null}
        {hasActions ? (
          <>
            <PageHeaderDesktopActions actions={actions} maxVisible={maxVisibleActions} />
            <PageHeaderMobileActions
              actions={actions}
              className={cn("col-start-3 row-start-1 flex items-center justify-self-end md:hidden", lineBox)}
            />
          </>
        ) : null}
      </div>
    </header>
  )
}
