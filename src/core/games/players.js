/** Who plays today: "Ana, Luis" → ["Ana", "Luis"]. */
export function parseNames(text) {
  return [...new Set(text.split(/[,\n]/).map((name) => name.trim()).filter(Boolean))]
}

/** How the class is described on screen. */
export function modality(count) {
  if (count === 0) return 'Sin nombres'
  if (count === 1) return '1 a 1'
  if (count === 2) return 'Pareja'
  return `Grupo de ${count}`
}
