import type { Meta, StoryObj } from "@storybook/react-vite"
import { Chip } from "./chip"

const meta: Meta<typeof Chip> = { title: "GCBA/UI/Chip", component: Chip }
export default meta
type Story = StoryObj<typeof Chip>

export const Default: Story = { args: { label: "Comuna 1", onRemove: () => {} } }

/** Override por `classNames`: chip cuadrado y con el ícono más grande. */
export const Personalizado: Story = {
  args: { label: "Comuna 1", onRemove: () => {}, className: "rounded-md", classNames: { icon: "size-4" } },
}

/** Chip de prestación: cuadradito de color y, seleccionado, navy lleno. Se usa como toggle. */
export const ConSwatch: Story = {
  render: () => (
    <div className="flex gap-2">
      <Chip label="Poda" swatch="#00642f" selected onRemove={() => {}} />
      <Chip label="Extracción" swatch="#cb3232" selected={false} onRemove={() => {}} />
    </div>
  ),
}
