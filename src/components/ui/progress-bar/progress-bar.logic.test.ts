import { describe, expect, it } from "vitest"

import { clampProgress, progressPercent } from "./progress-bar.logic"

describe("clampProgress", () => {
  it("deja pasar lo que ya está entre 0 y 1", () => {
    expect(clampProgress(0.4)).toBe(0.4)
  })
  it("acota por debajo y por arriba", () => {
    expect(clampProgress(-2)).toBe(0)
    expect(clampProgress(7)).toBe(1)
  })
  it("NaN e infinitos cuentan como 0", () => {
    expect(clampProgress(Number.NaN)).toBe(0)
    expect(clampProgress(Number.POSITIVE_INFINITY)).toBe(0)
  })
})

describe("progressPercent", () => {
  it("devuelve un entero de 0 a 100", () => {
    expect(progressPercent(0.456)).toBe(46)
    expect(progressPercent(3)).toBe(100)
    expect(progressPercent(-1)).toBe(0)
  })
})
