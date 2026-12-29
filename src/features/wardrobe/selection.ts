export function toggleSelected(selected: string[], id: string): string[] {
  return selected.includes(id)
    ? selected.filter((selectedId) => selectedId !== id)
    : [...selected, id];
}

/* For a long press: it never takes a garment out, and it starts the selection. */
export function addSelected(selected: string[] | null, id: string): string[] {
  if (selected === null) return [id];

  return selected.includes(id) ? selected : [...selected, id];
}

/* A garment deleted elsewhere must not stay selected. */
export function getSelectedItems<T extends { id: string }>(
  items: T[],
  selected: string[],
): T[] {
  return items.filter((item) => selected.includes(item.id));
}
