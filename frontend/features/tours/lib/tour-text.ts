/** "Hawassa & Jinka & Konso & Dorze" from the admin becomes "Hawassa, Jinka, Konso +1". */
export function shortDestination(destination: string) {
  const places = destination.split(' & ')
  if (places.length <= 3) return destination

  return `${places.slice(0, 3).join(', ')} +${places.length - 3}`
}

/** Admin texts arrive as one block with line breaks; a lone "Tour Overview" heading is dropped. */
export function textParagraphs(text: string) {
  return text
    .split(/[\r\n]+|(?=Meals:)/)
    .map((part) => part.trim())
    .filter((part) => part && !/^(tour )?overview:?$/i.test(part))
    .map((part) => part[0].toUpperCase() + part.slice(1))
}
