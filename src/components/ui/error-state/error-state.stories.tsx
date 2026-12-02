import type { Meta, StoryObj } from "@storybook/react-vite"
import { ErrorState } from "./error-state"

const meta: Meta<typeof ErrorState> = { title: "GCBA/UI/ErrorState", component: ErrorState }
export default meta
type Story = StoryObj<typeof ErrorState>

export const Default: Story = { args: { description: "Revisá tu conexión e intentá de nuevo." } }

export const ConReintento: Story = {
  args: { description: "El servidor no respondió.", onRetry: () => {} },
}

/** Override por `classNames`: texto de reintento propio y título más chico. */
export const Personalizado: Story = {
  args: { title: "Sin conexión", onRetry: () => {}, retryLabel: "Volver a intentar", classNames: { root: "py-4", title: "text-s6" } },
}
