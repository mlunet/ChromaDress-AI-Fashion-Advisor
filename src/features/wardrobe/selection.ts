export function toggleSelected(selected: string[], id: string): string[] {
  return selected.includes(id)
    ? selected.filter((selectedId) => selectedId !== id)
    : [...selected, id];
}

/* A garment deleted elsewhere must not stay selected. */
export function getSelectedItems<T extends { id: string }>(
  items: T[],
  selected: string[],
): T[] {
  return items.filter((item) => selected.includes(item.id));
}
