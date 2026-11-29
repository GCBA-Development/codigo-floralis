import type { Meta, StoryObj } from "@storybook/react-vite"
import { SimpleBarChart } from "./simple-bar-chart"

const meta: Meta<typeof SimpleBarChart> = { title: "GCBA/Data/SimpleBarChart", component: SimpleBarChart }
export default meta
type Story = StoryObj<typeof SimpleBarChart>

export const Default: Story = {
  args: { data: [{ label: "Poda", value: 120 }, { label: "Extracción", value: 80 }, { label: "Plantación", value: 45 }] },
  render: (args) => <div className="w-[480px]"><SimpleBarChart {...args} /></div>,
}

/** Nombres largos y ancho de celular: con `orientation="horizontal"` se leen completos, sin cortarse por los costados. */
export const NombresLargosCelular: Story = {
  args: {
    orientation: "horizontal",
    data: [
      { label: "Mantenimiento", value: 24743 },
      { label: "Veredas m2", value: 19573 },
      { label: "Arbol: poda de ramas integral y despejes", value: 3909 },
      { label: "Poda puntual", value: 2301 },
      { label: "Corte de raíz", value: 778 },
      { label: "Extracción", value: 687 },
    ],
  },
  render: (args) => <div className="w-[300px]"><SimpleBarChart {...args} /></div>,
}
