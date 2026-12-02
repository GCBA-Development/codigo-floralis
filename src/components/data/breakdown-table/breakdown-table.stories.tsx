import type { Meta, StoryObj } from "@storybook/react-vite"
import { BreakdownTable } from "./breakdown-table"

const meta: Meta<typeof BreakdownTable> = { title: "GCBA/Data/BreakdownTable", component: BreakdownTable }
export default meta
type Story = StoryObj<typeof BreakdownTable>

export const Default: Story = {
  args: { labelHeader: "Solicitud", limit: 5, items: [{ label: "Poda", value: 120 }, { label: "Extracción", value: 80 }, { label: "Plantación", value: 45 }] },
}

/** Override por `classNames`: barra más gruesa y en color de éxito, sin borde exterior. */
export const Personalizado: Story = {
  args: { ...Default.args, labelHeader: "Solicitud", limit: 5, className: "border-0", classNames: { bar: "h-2.5", barFill: "bg-success" } },
}
