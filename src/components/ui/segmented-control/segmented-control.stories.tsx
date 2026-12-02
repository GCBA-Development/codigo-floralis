import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { SegmentedControl } from "./segmented-control"

const meta: Meta<typeof SegmentedControl> = { title: "GCBA/UI/SegmentedControl", component: SegmentedControl }
export default meta
type Story = StoryObj<typeof SegmentedControl>

const OPTIONS = [
  { value: "mes", label: "Mes" },
  { value: "trimestre", label: "Trimestre" },
  { value: "anio", label: "Año" },
] as const

type Period = (typeof OPTIONS)[number]["value"]

function Controlled(props: Partial<React.ComponentProps<typeof SegmentedControl<Period>>>) {
  const [value, setValue] = React.useState<Period>("mes")
  return <SegmentedControl aria-label="Período" options={OPTIONS} value={value} onValueChange={setValue} {...props} />
}

export const Default: Story = { render: () => <Controlled /> }

export const Tamanos: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-3">
      <Controlled size="sm" />
      <Controlled size="md" />
      <Controlled size="lg" />
    </div>
  ),
}

/** Override por `classNames`: segmentos cuadrados con el seleccionado en el color primario. */
export const Personalizado: Story = {
  render: () => (
    <Controlled
      className="rounded-none"
      classNames={{ option: "rounded-none aria-checked:bg-primary aria-checked:text-primary-foreground" }}
    />
  ),
}
