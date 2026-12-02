import type { Meta, StoryObj } from "@storybook/react-vite"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, ArrowLeft01Icon, Delete02Icon, Download01Icon } from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PageHeader, type PageHeaderAction } from "./page-header"

const meta: Meta<typeof PageHeader> = { title: "GCBA/Layout/PageHeader", component: PageHeader }
export default meta
type Story = StoryObj<typeof PageHeader>

const mobile = { globals: { viewport: { value: "mobile1", isRotated: false } } }

const volver = (
  <Button size="icon-sm" variant="ghost" aria-label="Volver">
    <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} />
  </Button>
)

const dosAcciones: readonly PageHeaderAction[] = [
  { id: "exportar", label: "Exportar", icon: Download01Icon },
  { id: "nuevo", label: "Nuevo usuario", icon: Add01Icon, variant: "primary" },
]

const muchasAcciones: readonly PageHeaderAction[] = [
  { id: "exportar", label: "Exportar", icon: Download01Icon },
  { id: "nuevo", label: "Nueva corrida", icon: Add01Icon },
  { id: "historial", label: "Ver historial", href: "#historial" },
  { id: "reprocesar", label: "Reprocesar", loading: true },
  { id: "eliminar", label: "Eliminar", icon: Delete02Icon, destructive: true, disabled: true },
]

export const Default: Story = { args: { title: "Título de la página", subtitle: "Descripción breve de la sección" } }

export const ConStart: Story = { args: { start: volver, title: "Reclamo #1234", subtitle: "Ingresado el 12/03/2026" } }

export const DosAcciones: Story = {
  args: { title: "Gestión de usuarios", subtitle: "Alta, edición y baja de usuarios de la plataforma.", actions: dosAcciones },
}

export const DosAccionesMobile: Story = { ...mobile, args: { ...DosAcciones.args, start: volver } }

export const MuchasAcciones: Story = {
  args: { title: "Corridas de presupuesto", subtitle: "Más de 2 acciones: van a un menú.", actions: muchasAcciones },
}

export const ConEndCustom: Story = {
  args: { title: "Corrida 2026-03", subtitle: "Contenido custom en `end`.", end: <Badge>Abierta</Badge>, actions: dosAcciones },
}

export const Completo: Story = {
  args: { start: volver, title: "Detalle del usuario", subtitle: "Ana Pérez · ana@example.com", actions: dosAcciones },
}

export const TituloLargo: Story = {
  ...mobile,
  args: {
    start: volver,
    title: "Relevamiento integral del arbolado de alineación en la Comuna 4 con detalle de especies por cuadra",
    subtitle: "El título hace wrap por palabras y nunca queda comprimido por las acciones.",
    actions: dosAcciones,
  },
}

export const Large: Story = {
  args: { size: "lg", eyebrow: "Panel general", title: "Título de la página", subtitle: "Descripción breve de la sección", actions: dosAcciones },
}

/** Banda navy de tablero: título blanco, línea de contexto y acción clara a la derecha. */
export const Navy: Story = {
  args: {
    tone: "navy",
    wedge: true,
    title: "Tablero de arbolado",
    subtitle: "Ciudad · a octubre 2026 · plan base",
    actions: [{ id: "imprimir", label: "Imprimir / PDF", icon: Download01Icon }],
  },
}
