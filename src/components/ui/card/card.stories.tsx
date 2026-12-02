import type { Meta, StoryObj } from "@storybook/react-vite"
import { Card, CardContent, CardTitle } from "./card"

const meta: Meta<typeof Card> = { title: "GCBA/UI/Card", component: Card }
export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  render: () => (
    <Card>
      <CardTitle>Título</CardTitle>
      <CardContent>Contenido de la tarjeta</CardContent>
    </Card>
  ),
}

/** Override por `className` y `style`: radio y fondo propios (tu clase gana sobre la de la librería). */
export const Personalizado: Story = {
  render: () => (
    <Card className="rounded-lg bg-muted shadow-none" style={{ maxWidth: 320 }}>
      <CardTitle className="text-s4">Título</CardTitle>
      <CardContent>Contenido de la tarjeta</CardContent>
    </Card>
  ),
}
