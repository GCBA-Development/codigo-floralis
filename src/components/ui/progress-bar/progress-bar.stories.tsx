import type { Meta, StoryObj } from "@storybook/react-vite"
import { ProgressBar } from "./progress-bar"

const meta: Meta<typeof ProgressBar> = {
  title: "GCBA/UI/ProgressBar",
  component: ProgressBar,
  args: { value: 0.6, label: "Avance de ejecución" },
}
export default meta
type Story = StoryObj<typeof ProgressBar>

export const Default: Story = {}

export const Tonos: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <ProgressBar {...args} tone="default" />
      <ProgressBar {...args} tone="success" />
      <ProgressBar {...args} tone="warning" />
      <ProgressBar {...args} tone="destructive" />
    </div>
  ),
}

export const Tamanos: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <ProgressBar {...args} size="sm" />
      <ProgressBar {...args} size="md" />
      <ProgressBar {...args} size="lg" />
    </div>
  ),
}

/** Override por `classNames`: pista y relleno con clases propias. */
export const Personalizado: Story = {
  args: { classNames: { root: "h-3 rounded-none bg-secondary/20", fill: "rounded-none bg-secondary" } },
}
