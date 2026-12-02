import * as React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { BreakdownTable } from "@/components/data/breakdown-table"
import { KpiCard } from "@/components/data/kpi-card"
import { StatCard } from "@/components/data/stat-card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/data/table"
import { FilterBar } from "@/components/layout/filter-bar"
import { Card } from "@/components/ui/card"
import { Chip } from "@/components/ui/chip"
import { EmptyState } from "@/components/ui/empty-state"
import { ErrorState } from "@/components/ui/error-state"
import { ProgressBar } from "@/components/ui/progress-bar"
import { SegmentedControl } from "@/components/ui/segmented-control"

/** Etiqueta de apertura del elemento con ese `data-slot`. */
function tagOf(html: string, slot: string): string {
  const tag = html.match(new RegExp(`<[a-z0-9]+[^>]*data-slot="${slot}"[^>]*>`))
  if (!tag) throw new Error(`no hay data-slot="${slot}" en ${html}`)
  return tag[0]
}

function classesOf(html: string, slot: string): string[] {
  return (tagOf(html, slot).match(/class="([^"]*)"/)?.[1] ?? "").split(" ")
}

const render = (element: React.ReactElement) => renderToStaticMarkup(element)

const rootProps = { className: "rounded-none", style: { color: "red" }, id: "x", "aria-label": "y", "data-foo": "1" }

describe("contrato de personalización: raíz", () => {
  const cases: [string, React.ReactElement][] = [
    ["card", <Card key="a" {...rootProps} />],
    ["kpi-card", <KpiCard key="b" label="L" value={1} {...rootProps} />],
    ["stat-card", <StatCard key="c" label="L" value="1" subtitle="s" {...rootProps} />],
    ["empty-state", <EmptyState key="d" title="t" {...rootProps} />],
    ["error-state", <ErrorState key="e" {...rootProps} />],
    ["progress-bar", <ProgressBar key="f" value={0.5} {...rootProps} />],
    ["filter-bar", <FilterBar key="g" {...rootProps} />],
    ["breakdown-table", <BreakdownTable key="h" items={[]} labelHeader="L" limit={1} {...rootProps} />],
  ]

  it.each(cases)("%s: className gana sobre el radio por defecto y pasan style y props nativas", (slot, element) => {
    const html = render(element)
    const classes = classesOf(html, slot)
    expect(classes).toContain("rounded-none")
    expect(classes.filter((c) => /^rounded-(xl|2xl|lg|full)$/.test(c))).toEqual([])
    const tag = tagOf(html, slot)
    expect(tag).toContain('color:red')
    expect(tag).toContain('id="x"')
    expect(tag).toContain('aria-label="y"')
    expect(tag).toContain('data-foo="1"')
  })

  it("SegmentedControl: className, style y props nativas llegan al grupo", () => {
    const html = render(
      <SegmentedControl options={[{ value: "a", label: "A" }]} value="a" onValueChange={() => {}} {...rootProps} />,
    )
    const tag = tagOf(html, "segmented-control")
    expect(classesOf(html, "segmented-control")).toContain("rounded-none")
    expect(classesOf(html, "segmented-control")).not.toContain("rounded-lg")
    expect(tag).toContain('color:red')
    expect(tag).toContain('aria-label="y"')
    expect(tag).toContain('data-foo="1"')
  })

  it("Chip: className, props nativas y data-slot", () => {
    const html = render(<Chip label="Comuna 1" onRemove={() => {}} className="rounded-none" aria-label="Quitar" data-foo="1" />)
    expect(classesOf(html, "chip")).toContain("rounded-none")
    expect(classesOf(html, "chip")).not.toContain("rounded-full")
    expect(tagOf(html, "chip")).toContain('aria-label="Quitar"')
    expect(tagOf(html, "chip")).toContain('data-foo="1"')
  })
})

describe("contrato de personalización: partes", () => {
  it("KpiCard: classNames por parte pisan los defaults y cada parte tiene data-slot", () => {
    const html = render(
      <KpiCard
        label="L"
        value={5}
        suffix="%"
        icon={<svg />}
        classNames={{ root: "rounded-none", label: "text-s5", value: "font-normal", suffix: "opacity-50", icon: "mt-0" }}
      />,
    )
    expect(classesOf(html, "kpi-card")).toContain("rounded-none")
    expect(classesOf(html, "kpi-card-label")).toContain("text-s5")
    expect(classesOf(html, "kpi-card-label")).not.toContain("text-s6")
    expect(classesOf(html, "kpi-card-value")).toContain("font-normal")
    expect(classesOf(html, "kpi-card-value")).not.toContain("font-semibold")
    expect(classesOf(html, "kpi-card-suffix")).toContain("opacity-50")
    expect(classesOf(html, "kpi-card-icon")).toContain("mt-0")
  })

  it("KpiCard: valor con la tipografía de número, tabular y rótulo en sentence-case legible", () => {
    const html = render(<KpiCard label="Total" value={1200} />)
    expect(classesOf(html, "kpi-card-value")).toEqual(expect.arrayContaining(["tabular-nums", "text-number-highlight"]))
    const label = classesOf(html, "kpi-card-label")
    expect(label).toContain("text-s6")
    expect(label).not.toContain("uppercase")
    expect(classesOf(html, "kpi-card")).not.toContain("bg-linear-to-br")
  })

  it("KpiCard: sin suffix no renderiza la parte; cargando mantiene el texto del valor enmascarado", () => {
    expect(render(<KpiCard label="L" value={1} />)).not.toContain("kpi-card-suffix")
    const loading = render(<KpiCard label="L" value={0} loading />)
    expect(tagOf(loading, "kpi-card-value")).toContain('aria-busy="true"')
    expect(loading).toContain(">0<")
  })

  it("StatCard: classNames por parte y data-slot", () => {
    const html = render(
      <StatCard label="L" value="1" subtitle="s" classNames={{ root: "px-0", label: "text-s5", value: "font-normal", subtitle: "italic" }} />,
    )
    expect(classesOf(html, "stat-card")).toContain("px-0")
    expect(classesOf(html, "stat-card")).not.toContain("px-4")
    expect(classesOf(html, "stat-card-label")).toContain("text-s5")
    expect(classesOf(html, "stat-card-value")).toContain("font-normal")
    expect(classesOf(html, "stat-card-subtitle")).toContain("italic")
  })

  it("Table: classNames.root, table y partes con su className y data-slot", () => {
    const html = render(
      <Table className="w-auto" classNames={{ root: "overflow-visible", table: "table-fixed" }}>
        <TableHeader className="bg-transparent">
          <TableRow>
            <TableHead numeric className="h-12">N</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell numeric className="py-1">1</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    )
    expect(classesOf(html, "table-root")).toContain("overflow-visible")
    expect(classesOf(html, "table-root")).not.toContain("overflow-x-auto")
    expect(classesOf(html, "table")).toEqual(expect.arrayContaining(["w-auto", "table-fixed"]))
    expect(classesOf(html, "table-header")).toContain("bg-transparent")
    expect(classesOf(html, "table-header")).not.toContain("bg-muted/40")
    const head = classesOf(html, "table-head")
    expect(head).toEqual(expect.arrayContaining(["h-12", "text-right", "text-s6", "font-medium"]))
    expect(head).not.toContain("h-10")
    expect(head).not.toContain("uppercase")
    const cell = classesOf(html, "table-cell")
    expect(cell).toEqual(expect.arrayContaining(["py-1", "text-right", "tabular-nums"]))
    expect(cell).not.toContain("py-3")
  })

  it("BreakdownTable: classNames por parte, cifras tabulares a la derecha, sin tamaños de 10px", () => {
    const html = render(
      <BreakdownTable
        items={[{ label: "Poda", value: 3 }]}
        labelHeader="Solicitud"
        limit={5}
        classNames={{ root: "rounded-none", header: "bg-transparent", row: "h-14", value: "font-normal", barFill: "bg-success", share: "text-s5", rank: "rounded-full", label: "italic", bar: "h-3" }}
      />,
    )
    expect(classesOf(html, "breakdown-table")).toContain("rounded-none")
    expect(classesOf(html, "table-header")).toContain("bg-transparent")
    expect(classesOf(html, "table-row")).toContain("h-14")
    const value = classesOf(html, "breakdown-table-value")
    expect(value).toEqual(expect.arrayContaining(["text-right", "tabular-nums", "font-normal"]))
    expect(value).not.toContain("font-semibold")
    expect(classesOf(html, "breakdown-table-bar-fill")).toContain("bg-success")
    expect(classesOf(html, "breakdown-table-share")).toContain("text-s5")
    expect(classesOf(html, "breakdown-table-rank")).toContain("rounded-full")
    expect(classesOf(html, "breakdown-table-label")).toContain("italic")
    expect(classesOf(html, "breakdown-table-bar")).toContain("h-3")
    expect(html).not.toContain("text-s7")
    expect(html).not.toContain("uppercase")
  })

  it("EmptyState: partes con data-slot y classNames; sin icon, description ni action no las renderiza", () => {
    const full = render(
      <EmptyState title="Sin datos" description="d" icon={<svg />} action={<button>Ir</button>} classNames={{ root: "py-2", title: "text-s4", description: "italic", icon: "mb-0", action: "mt-0" }} />,
    )
    expect(classesOf(full, "empty-state")).toContain("py-2")
    expect(classesOf(full, "empty-state")).not.toContain("py-8")
    expect(classesOf(full, "empty-state-title")).toContain("text-s4")
    expect(classesOf(full, "empty-state-description")).toContain("italic")
    expect(classesOf(full, "empty-state-icon")).toContain("mb-0")
    expect(classesOf(full, "empty-state-action")).toContain("mt-0")
    const minimal = render(<EmptyState title="Sin datos" />)
    for (const slot of ["icon", "description", "action"]) expect(minimal).not.toContain(`empty-state-${slot}`)
  })

  it("ErrorState: role=alert, reintento sólo con onRetry y etiqueta configurable", () => {
    const withoutRetry = render(<ErrorState />)
    expect(tagOf(withoutRetry, "error-state")).toContain('role="alert"')
    expect(withoutRetry).not.toContain("Reintentar")
    const withRetry = render(<ErrorState onRetry={() => {}} classNames={{ action: "mt-0", title: "text-s4" }} />)
    expect(withRetry).toContain("Reintentar")
    expect(classesOf(withRetry, "error-state-action")).toContain("mt-0")
    expect(classesOf(withRetry, "error-state-title")).toContain("text-s4")
    expect(render(<ErrorState onRetry={() => {}} retryLabel="Probar de nuevo" />)).toContain("Probar de nuevo")
  })

  it("SegmentedControl: radiogroup con aria-checked, roving tabindex y classNames.option", () => {
    const html = render(
      <SegmentedControl
        aria-label="Vista"
        options={[{ value: "a", label: "A" }, { value: "b", label: "B" }]}
        value="b"
        onValueChange={() => {}}
        classNames={{ option: "rounded-none" }}
      />,
    )
    expect(tagOf(html, "segmented-control")).toContain('role="radiogroup"')
    const options = html.match(/<button[^>]*>/g) ?? []
    expect(options).toHaveLength(2)
    expect(options[0]).toContain('aria-checked="false"')
    expect(options[0]).toContain('tabindex="-1"')
    expect(options[1]).toContain('aria-checked="true"')
    expect(options[1]).toContain('tabindex="0"')
    expect(options.every((option) => option.includes('role="radio"') && option.includes("rounded-none"))).toBe(true)
  })

  it("SegmentedControl: sin valor elegido, el primer segmento entra en el orden de tabulación", () => {
    const html = render(<SegmentedControl options={[{ value: "a", label: "A" }, { value: "b", label: "B" }]} value={"" as "a"} onValueChange={() => {}} />)
    const options = html.match(/<button[^>]*>/g) ?? []
    expect(options[0]).toContain('tabindex="0"')
    expect(options[1]).toContain('tabindex="-1"')
  })

  it("ProgressBar: aria de progressbar, acotado a 0..100 y classNames", () => {
    const html = render(<ProgressBar value={0.456} label="Avance" tone="success" classNames={{ root: "h-4", fill: "bg-destructive" }} />)
    const root = tagOf(html, "progress-bar")
    expect(root).toContain('role="progressbar"')
    expect(root).toContain('aria-label="Avance"')
    expect(root).toContain('aria-valuemin="0"')
    expect(root).toContain('aria-valuemax="100"')
    expect(root).toContain('aria-valuenow="46"')
    expect(classesOf(html, "progress-bar")).toContain("h-4")
    expect(classesOf(html, "progress-bar")).not.toContain("h-1.5")
    expect(classesOf(html, "progress-bar-fill")).toContain("bg-destructive")
    expect(classesOf(html, "progress-bar-fill")).not.toContain("bg-success")
    expect(tagOf(html, "progress-bar-fill")).toContain("width:45.6%")
  })

  it("ProgressBar: valores fuera de rango se acotan", () => {
    expect(tagOf(render(<ProgressBar value={2} />), "progress-bar")).toContain('aria-valuenow="100"')
    expect(tagOf(render(<ProgressBar value={-1} />), "progress-bar")).toContain('aria-valuenow="0"')
    expect(tagOf(render(<ProgressBar value={2} />), "progress-bar-fill")).toContain("width:100%")
  })

  it("FilterBar: sin chips (o con chips vacíos) no renderiza la fila de chips", () => {
    for (const chips of [undefined, null, false, []]) {
      expect(render(<FilterBar chips={chips}>filtros</FilterBar>)).not.toContain("filter-bar-chips")
    }
    expect(render(<FilterBar chips={[<Chip key="a" label="Comuna 1" onRemove={() => {}} />]}>filtros</FilterBar>)).toContain("filter-bar-chips")
  })

  it("FilterBar: actions sólo si hay; sticky por defecto con top configurable; sticky=false lo desactiva", () => {
    expect(render(<FilterBar>f</FilterBar>)).not.toContain("filter-bar-actions")
    expect(render(<FilterBar actions={<button>Buscar</button>}>f</FilterBar>)).toContain("filter-bar-actions")
    const sticky = render(<FilterBar top={56}>f</FilterBar>)
    expect(classesOf(sticky, "filter-bar")).toContain("sticky")
    expect(tagOf(sticky, "filter-bar")).toContain("top:56px")
    const fixed = render(<FilterBar sticky={false} top={56}>f</FilterBar>)
    expect(classesOf(fixed, "filter-bar")).not.toContain("sticky")
    expect(tagOf(fixed, "filter-bar")).not.toContain("top:")
  })

  it("FilterBar: classNames por parte", () => {
    const html = render(
      <FilterBar chips={<span>c</span>} actions={<span>a</span>} classNames={{ root: "px-0", controls: "gap-0", chips: "gap-0", actions: "gap-0" }}>
        f
      </FilterBar>,
    )
    expect(classesOf(html, "filter-bar")).toContain("px-0")
    expect(classesOf(html, "filter-bar")).not.toContain("px-3")
    for (const part of ["controls", "chips", "actions"]) expect(classesOf(html, `filter-bar-${part}`)).toContain("gap-0")
  })
})
