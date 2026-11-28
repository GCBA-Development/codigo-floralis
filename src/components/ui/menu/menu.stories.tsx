import type { Meta, StoryObj } from "@storybook/react-vite"
import { Menu, MenuContent, MenuItem, MenuLinkItem, MenuSeparator, MenuTrigger } from "./menu"
import { Button } from "@/components/ui/button"

const meta: Meta<typeof Menu> = { title: "GCBA/UI/Menu", component: Menu }
export default meta
type Story = StoryObj<typeof Menu>

export const Default: Story = {
  render: () => (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>Acciones</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>Editar</MenuItem>
        <MenuItem>Duplicar</MenuItem>
        <MenuLinkItem href="#historial">Ver historial</MenuLinkItem>
        <MenuItem disabled>Archivar</MenuItem>
        <MenuSeparator />
        <MenuItem destructive>Eliminar</MenuItem>
      </MenuContent>
    </Menu>
  ),
}
