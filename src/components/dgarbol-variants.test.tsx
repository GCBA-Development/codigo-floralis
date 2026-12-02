import * as React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { KpiCard } from "@/components/data/kpi-card"
import { KpiStrip } from "@/components/data/kpi-strip"
import { FilterBar, FilterBarField } from "@/components/layout/filter-bar"
import { PageHeader } from "@/components/layout/page-header"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Chip } from "@/components/ui/chip"

const render = (element: React.ReactElement) => renderToStaticMarkup(element)

describe("KpiCard tone", () => {
  it("sin tone no agrega contexto ni subrayado (retrocompatible)", () => {
    const html = render(<KpiCard label="L" value={1} context="ctx" />)
    expect(html).not.toContain("kpi-card-underline")
    expect(html).not.toContain("kpi-card-context")
  })
  it.each([
    ["positive", "text-success"],
    ["negative", "text-destructive"],
    ["info", "text-info"],
  ] as const)("%s colorea la cifra y el subrayado", (tone, valueClass) => {
    const html = render(<KpiCard label="L" value={1} tone={tone} context="vs. mes anterior" />)
    expect(html).toContain(valueClass)
    expect(html).toContain(valueClass.replace("text-", "bg-"))
    expect(html).toContain("vs. mes anterior")
  })
  it("no dibuja contexto si no se pasa", () => {
    expect(render(<KpiCard label="L" value={1} tone="info" />)).not.toContain("kpi-card-context")
  })
})

describe("KpiStrip", () => {
  it("envuelve a los hijos en una sola card con grilla", () => {
    const html = render(
      <KpiStrip>
        <KpiCard label="A" value={1} tone="positive" />
        <KpiCard label="B" value={2} tone="negative" />
      </KpiStrip>,
    )
    expect(html).toContain('data-slot="kpi-strip"')
    expect(html).toContain("grid-cols-2")
    expect(html).toContain("auto-fit")
    expect(html.match(/data-slot="kpi-card"/g)).toHaveLength(2)
  })
})

describe("PageHeader tone", () => {
  it("default no cambia: sin banda navy", () => {
    const html = render(<PageHeader title="T" />)
    expect(html).not.toContain("navy")
    expect(html).toContain('data-tone="default"')
  })
  it("navy renderiza banda, subtítulo y cuña opcional", () => {
    const html = render(<PageHeader tone="navy" title="T" subtitle="Ciudad" wedge />)
    expect(html).toContain("bg-banner")
    expect(html).toContain("text-banner-foreground/70")
    expect(html).toContain("page-header-wedge")
  })
  it("la cuña requiere tone navy", () => {
    expect(render(<PageHeader title="T" wedge />)).not.toContain("page-header-wedge")
  })
})

describe("FilterBar variantes", () => {
  it("card (default) conserva sombra y radio", () => {
    expect(render(<FilterBar />)).toContain("rounded-xl")
  })
  it("bar es de ancho completo con borde inferior y sin sombra", () => {
    const html = render(<FilterBar variant="bar" />)
    expect(html).toContain("border-b")
    expect(html).not.toContain("shadow-")
  })
  it("aside se dibuja antes de actions y solo aside lleva ml-auto", () => {
    const html = render(<FilterBar aside="Último mes cargado: Octubre" actions={<button>Ir</button>} />)
    expect(html.indexOf("filter-bar-aside")).toBeLessThan(html.indexOf("filter-bar-actions"))
    const actionsTag = html.match(/<div[^>]*data-slot="filter-bar-actions"[^>]*>/)?.[0] ?? ""
    expect(actionsTag).not.toContain("ml-auto")
  })
  it("FilterBarField asocia el rótulo con el control", () => {
    expect(render(<FilterBarField label="Comuna" htmlFor="c"><input id="c" /></FilterBarField>)).toContain('for="c"')
  })
})

describe("Card flat y CardHeader", () => {
  it("flat quita sombra y usa radio chico", () => {
    const html = render(<Card variant="flat" />)
    expect(html).toContain("rounded ")
    expect(html).not.toContain("shadow-")
  })
  it("CardHeader navy muestra título, bajada y acciones", () => {
    const html = render(<CardHeader tone="navy" title="Título" description="bajada" actions={<button>Ver</button>} />)
    expect(html).toContain("bg-banner")
    expect(html).toContain("text-banner-foreground/60")
    expect(html).toContain("card-header-actions")
  })
  it("CardContent recibe padding dentro de una card plana", () => {
    expect(render(<Card variant="flat"><CardContent /></Card>)).toContain("in-data-[variant=flat]:p-4")
  })
})

describe("Chip swatch y selected", () => {
  it("sin props nuevas queda removible, sin aria-pressed", () => {
    const html = render(<Chip label="A" onRemove={() => {}} />)
    expect(html).toContain("chip-icon")
    expect(html).not.toContain("aria-pressed")
  })
  it("swatch pinta el cuadradito con el color", () => {
    expect(render(<Chip label="A" swatch="#ff0000" onRemove={() => {}} />)).toContain("background-color:#ff0000")
  })
  it("selected es navy, expone aria-pressed y oculta el ícono de quitar", () => {
    const html = render(<Chip label="A" selected onRemove={() => {}} />)
    expect(html).toContain('aria-pressed="true"')
    expect(html).toContain("bg-selected")
    expect(html).not.toContain("chip-icon")
  })
  it("selected=false sigue siendo toggle", () => {
    expect(render(<Chip label="A" selected={false} onRemove={() => {}} />)).toContain('aria-pressed="false"')
  })
})

describe("KpiCard con value string", () => {
  it("muestra el texto ya formateado tal cual", () => {
    expect(renderToStaticMarkup(<KpiCard label="Vs plan" value="+0,6%" tone="positive" />)).toContain("+0,6%")
  })
})
