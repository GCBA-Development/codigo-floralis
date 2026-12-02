import type { Meta, StoryObj } from "@storybook/react-vite"
import { KpiCard } from "./kpi-card"

const meta: Meta<typeof KpiCard> = { title: "GCBA/Data/KpiCard", component: KpiCard }
export default meta
type Story = StoryObj<typeof KpiCard>

export const Primary: Story = { args: { label: "Total de intervenciones", value: 12840, variant: "primary" } }
export const Secondary: Story = { args: { label: "Pendientes", value: 320 } }
export const Loading: Story = { args: { label: "Pendientes", value: 0, loading: true } }
/** Rótulo que sale del dato (todavía desconocido): se enmascara junto con el valor. */
export const LoadingUnknownLabel: Story = { args: { label: "", value: 0, loading: true, labelPlaceholder: "Prestación con más casos" } }

/** Override por `classNames` (y `className`/`style` en la raíz): valor más chico y sufijo atenuado. */
export const Personalizado: Story = {
  args: { label: "Cobertura", value: 82, suffix: "%", className: "rounded-none", classNames: { value: "text-s3", suffix: "text-muted-foreground" } },
}
