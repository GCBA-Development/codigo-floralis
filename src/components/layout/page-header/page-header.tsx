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
  /**
   * `default`: encabezado editorial con línea inferior. `navy`: banda de ancho completo con fondo navy, título blanco de 22px
   * y subtítulo de 12px (línea de contexto). Con `navy` se ignoran `size` y `eyebrow`.
   */
  tone?: "default" | "navy"
  /** Cuña diagonal azul en el borde derecho. Solo con `tone="navy"`. */
  wedge?: boolean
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
  tone = "default",
  wedge = false,
}: PageHeaderProps) {
  const isNavy = tone === "navy"
  const large = !isNavy && (size === "lg" || size === "large")
  const hasActions = actions !== undefined && actions.length > 0
  // Misma altura de línea que el h1: centra start y acciones con la primera línea del título aunque haya subtítulo.
  const lineBox = large ? "h-[1.25em] text-s1" : "h-[1.33em] text-s2"
  return (
    <header
      data-tone={tone}
      className={cn(
        // Encabezado editorial: título alineado a la izquierda, acciones a la derecha y una línea fina que cierra el bloque.
        "flex flex-wrap items-start gap-x-4 gap-y-3",
        isNavy
          ? "relative w-full items-center overflow-hidden bg-banner px-6 py-5 text-banner-foreground"
          : cn("border-b border-(--hairline)", large ? "rise-in gap-x-6 pb-6" : "pb-5")
      )}
    >
      {isNavy && wedge ? (
        <span
          aria-hidden
          data-slot="page-header-wedge"
          className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-banner-accent [clip-path:polygon(40%_0,100%_0,100%_100%,0_100%)]"
        />
      ) : null}
      {start ? <div className={cn("flex shrink-0 items-center", lineBox)}>{start}</div> : null}
      <div className={cn("relative flex min-w-0 flex-1 basis-0 flex-col", large ? "gap-2" : "gap-1.5")}>
        {large && eyebrow ? (
          <span className="text-s7 font-semibold uppercase tracking-[0.16em] text-muted-foreground">{eyebrow}</span>
        ) : null}
        {isNavy ? (
          <h1 className="text-[22px] leading-tight font-bold tracking-[-0.015em] text-balance break-words text-banner-foreground">{title}</h1>
        ) : large ? (
          <Text as="h1" variant="pageTitle" className="text-s1 leading-[1.25] font-bold tracking-[-0.02em] text-balance break-words">
            {title}
          </Text>
        ) : (
          <h1 className="text-s2 leading-[1.33] font-bold tracking-[-0.015em] text-balance break-words text-primary">{title}</h1>
        )}
        {subtitle && isNavy ? (
          <div className="text-xs text-pretty text-banner-foreground/70">{subtitle}</div>
        ) : subtitle ? (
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
        <div className="relative order-last flex w-full flex-wrap items-center gap-2 md:order-none md:w-auto md:flex-nowrap">{end}</div>
      ) : null}
      {hasActions ? (
        <>
          <PageHeaderDesktopActions actions={actions} maxVisible={maxVisibleActions} onNavy={isNavy} />
          <PageHeaderMobileActions actions={actions} onNavy={isNavy} className={cn("relative flex shrink-0 items-center md:hidden", lineBox)} />
        </>
      ) : null}
    </header>
  )
}
