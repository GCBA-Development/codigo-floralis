import type { Meta, StoryObj } from "@storybook/react-vite"
import { StatCard } from "./stat-card"

const meta: Meta<typeof StatCard> = { title: "GCBA/Data/StatCard", component: StatCard }
export default meta
type Story = StoryObj<typeof StatCard>

export const Featured: Story = { args: { label: "Inversión", value: "$1.250 M", subtitle: "Acumulado anual", featured: true } }
export const Default: Story = { args: { label: "Avance", value: "72%", subtitle: "Sobre lo planificado" } }
/** Cargando: el rótulo se ve; el valor y un subtítulo que depende del dato (vacío) se enmascaran. */
export const Loading: Story = { args: { label: "Avance", value: "0", subtitle: "", loading: true, subtitlePlaceholder: "72% de lo planificado" } }
export const LoadingStaticSubtitle: Story = { args: { label: "Avance", value: "0", subtitle: "Sobre lo planificado", loading: true } }

/** Override por `classNames` (y `className`/`style` en la raíz): sin borde y con el valor más chico. */
export const Personalizado: Story = {
  args: { label: "Ejecutado", value: "1.240", subtitle: "de 1.500 previstos", className: "border-0 px-0", classNames: { value: "text-s2" } },
}
