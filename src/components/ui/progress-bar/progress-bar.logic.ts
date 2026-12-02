/** Lleva el progreso (0..1) al rango válido; lo que no es un número finito cuenta como 0. */
export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.min(1, Math.max(0, value))
}

/** Progreso (0..1) como porcentaje entero (0..100), para `aria-valuenow`. */
export function progressPercent(value: number): number {
  return Math.round(clampProgress(value) * 100)
}
