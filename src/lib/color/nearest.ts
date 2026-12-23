import { differenceCiede2000, parse } from "culori";

export type PaletteColor = {
  name: string;
  hex: string;
};

const distance = differenceCiede2000();

export function findNearestColor<T extends PaletteColor>(
  hex: string,
  palette: T[],
): T {
  if (palette.length === 0) {
    throw new Error("Empty palette");
  }

  const target = parse(hex);

  if (!target) {
    throw new Error(`Invalid input color: ${hex}`);
  }

  let nearestColor = palette[0];
  let minDistance = Infinity;

  for (const color of palette) {
    const candidate = parse(color.hex);

    if (!candidate) throw new Error(`Invalid color in palette: ${color.hex}`);

    const currentDistance = distance(target, candidate);

    if (currentDistance < minDistance) {
      minDistance = currentDistance;
      nearestColor = color;
    }
  }

  return nearestColor;
}
