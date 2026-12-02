import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./card"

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

/** Card plana de tablero: franja navy, cuerpo blanco, sin sombra. */
export const HeaderNavy: Story = {
  render: () => (
    <Card variant="flat" style={{ maxWidth: 480 }}>
      <CardHeader
        tone="navy"
        title="Ejecución por comuna"
        description="a octubre 2026"
        actions={<Button size="xs" variant="outline">Ver detalle</Button>}
      />
      <CardContent>Contenido de la tarjeta</CardContent>
    </Card>
  ),
}
