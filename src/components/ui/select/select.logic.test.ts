import { describe, expect, it } from "vitest"

import { matchesQuery } from "./select.logic"

describe("matchesQuery", () => {
  it("sin búsqueda coincide siempre", () => {
    expect(matchesQuery("Tilo", "")).toBe(true)
    expect(matchesQuery("Tilo", "   ")).toBe(true)
  })
  it("busca por parte del texto, sin importar mayúsculas", () => {
    expect(matchesQuery("Fresno americano", "AMERIC")).toBe(true)
  })
  it("ignora tildes en la búsqueda y en el texto", () => {
    expect(matchesQuery("Plátano", "platano")).toBe(true)
    expect(matchesQuery("Paraiso", "paraíso")).toBe(true)
  })
  it("sin coincidencia devuelve false", () => {
    expect(matchesQuery("Tipa", "roble")).toBe(false)
  })
  it("un texto vacío sólo coincide con la búsqueda vacía", () => {
    expect(matchesQuery("", "")).toBe(true)
    expect(matchesQuery("", "t")).toBe(false)
  })
})
