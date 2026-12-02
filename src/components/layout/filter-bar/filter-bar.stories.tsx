import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import { Chip } from "@/components/ui/chip"
import { FilterBar, FilterBarField } from "./filter-bar"

const meta: Meta<typeof FilterBar> = { title: "GCBA/Layout/FilterBar", component: FilterBar }
export default meta
type Story = StoryObj<typeof FilterBar>

const Control = ({ children }: { children: string }) => (
  <span className="rounded-md border border-border px-3 py-1.5 text-s6">{children}</span>
)

export const Default: Story = {
  args: {
    sticky: false,
    children: (
      <>
        <Control>Comuna</Control>
        <Control>Desde</Control>
        <Control>Hasta</Control>
      </>
    ),
    actions: <Button size="sm">Buscar</Button>,
  },
}

/** Los chips van en la misma fila si entran y bajan si no. Sin chips no queda ninguna fila vacía. */
export const ConChips: Story = {
  args: {
    ...Default.args,
    chips: [
      <Chip key="1" label="Comuna 1" onRemove={() => {}} />,
      <Chip key="2" label="Desde 01/2026" onRemove={() => {}} />,
    ],
  },
}

export const Sticky: Story = {
  args: { ...ConChips.args, sticky: true, top: 0 },
  render: (args) => (
    <div className="h-64 overflow-auto">
      <FilterBar {...args} />
      <div className="h-[600px] pt-4 text-s6 text-muted-foreground">Contenido que scrollea debajo de la barra.</div>
    </div>
  ),
}

/** Override por `classNames`, `className` y `style`: sin sombra y con el espaciado más ajustado. */
export const Personalizado: Story = {
  args: { ...ConChips.args, className: "shadow-none", classNames: { root: "rounded-lg px-2", actions: "gap-1" } },
}

/** Banda sticky de ancho completo con rótulos en mayúsculas y texto meta a la derecha. */
export const Bar: Story = {
  args: {
    variant: "bar",
    sticky: false,
    children: (
      <>
        <FilterBarField label="Comuna">
          <Control>Todas</Control>
        </FilterBarField>
        <FilterBarField label="Año">
          <Control>2026</Control>
        </FilterBarField>
      </>
    ),
    aside: "Último mes cargado: Octubre",
    actions: <Button size="sm">Actualizar</Button>,
  },
}
