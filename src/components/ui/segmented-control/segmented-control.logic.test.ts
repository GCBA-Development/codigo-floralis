import { describe, expect, it } from "vitest"

import { nextSegmentIndex } from "./segmented-control.logic"

describe("nextSegmentIndex", () => {
  it("las flechas derecha y abajo avanzan y dan la vuelta", () => {
    expect(nextSegmentIndex(3, 0, "ArrowRight")).toBe(1)
    expect(nextSegmentIndex(3, 1, "ArrowDown")).toBe(2)
    expect(nextSegmentIndex(3, 2, "ArrowRight")).toBe(0)
  })
  it("las flechas izquierda y arriba retroceden y dan la vuelta", () => {
    expect(nextSegmentIndex(3, 2, "ArrowLeft")).toBe(1)
    expect(nextSegmentIndex(3, 1, "ArrowUp")).toBe(0)
    expect(nextSegmentIndex(3, 0, "ArrowLeft")).toBe(2)
  })
  it("Home y End van a los extremos", () => {
    expect(nextSegmentIndex(4, 2, "Home")).toBe(0)
    expect(nextSegmentIndex(4, 1, "End")).toBe(3)
  })
  it("sin selección (-1) las flechas entran por el extremo que corresponde", () => {
    expect(nextSegmentIndex(3, -1, "ArrowRight")).toBe(0)
    expect(nextSegmentIndex(3, -1, "ArrowLeft")).toBe(2)
  })
  it("otras teclas y grupos vacíos no navegan", () => {
    expect(nextSegmentIndex(3, 0, "Enter")).toBeNull()
    expect(nextSegmentIndex(0, 0, "ArrowRight")).toBeNull()
  })
})
