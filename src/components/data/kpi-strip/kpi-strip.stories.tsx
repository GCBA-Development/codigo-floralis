import type { Meta, StoryObj } from "@storybook/react-vite"

import { KpiCard } from "@/components/data/kpi-card"
import { KpiStrip } from "./kpi-strip"

const meta: Meta<typeof KpiStrip> = { title: "GCBA/Data/KpiStrip", component: KpiStrip }
export default meta
type Story = StoryObj<typeof KpiStrip>

export const Default: Story = {
  render: () => (
    <KpiStrip>
      <KpiCard label="Ejecutado" value={87} suffix="%" tone="positive" context="+4 pts vs. mes anterior" />
      <KpiCard label="Desvío" value={12} suffix="%" tone="negative" context="sobre el plan" />
      <KpiCard label="Árboles" value={1840} tone="info" context="plantados en el año" />
      <KpiCard label="Reclamos" value={320} tone="default" context="abiertos" />
    </KpiStrip>
  ),
}

export const Mobile: Story = {
  ...Default,
  globals: { viewport: { value: "mobile1", isRotated: false } },
}
