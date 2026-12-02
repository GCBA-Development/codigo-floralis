import type { Meta, StoryObj } from "@storybook/react-vite"
import { HugeiconsIcon } from "@hugeicons/react"
import { Database01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { EmptyState } from "./empty-state"

const meta: Meta<typeof EmptyState> = { title: "GCBA/UI/EmptyState", component: EmptyState }
export default meta
type Story = StoryObj<typeof EmptyState>

export const Default: Story = {
  args: { title: "Sin resultados", description: "Probá con otros filtros o ampliá el período." },
}

export const ConIconoYAccion: Story = {
  args: {
    icon: <HugeiconsIcon icon={Database01Icon} />,
    title: "Todavía no hay datos",
    description: "Importá un archivo para ver el tablero.",
    action: <Button variant="tertiary" size="sm">Importar</Button>,
  },
}

/** Override por `classNames` (y `className`/`style` en la raíz): acá, más compacto y con el título en 14px. */
export const Personalizado: Story = {
  args: {
    title: "Sin resultados",
    classNames: { root: "py-3", title: "text-s5 font-bold" },
    className: "rounded-lg border border-dashed border-border",
  },
}
