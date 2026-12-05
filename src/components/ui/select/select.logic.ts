/** Texto comparable: sin tildes, en minúsculas y sin espacios en los extremos. */
function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim()
}

/** Si el texto contiene la búsqueda, sin importar mayúsculas ni tildes. Sin búsqueda, siempre. */
export function matchesQuery(text: string, query: string): boolean {
  return normalize(text).includes(normalize(query))
}
