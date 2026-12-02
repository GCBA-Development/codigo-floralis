/**
 * Índice al que mueve el foco (y la selección) una tecla dentro de un grupo de `count` opciones.
 * Las flechas dan la vuelta; `Home`/`End` van a los extremos. Devuelve `null` si la tecla no navega.
 */
export function nextSegmentIndex(count: number, current: number, key: string): number | null {
  if (count <= 0) return null
  switch (key) {
    case "ArrowRight":
    case "ArrowDown":
      return (current + 1) % count
    case "ArrowLeft":
    case "ArrowUp":
      return (current <= 0 ? count : current) - 1
    case "Home":
      return 0
    case "End":
      return count - 1
    default:
      return null
  }
}
