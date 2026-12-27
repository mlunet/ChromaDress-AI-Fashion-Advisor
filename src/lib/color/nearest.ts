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

  return findNearestColors(hex, palette, 1)[0];
}

export function findNearestColors<T extends PaletteColor>(
  hex: string,
  palette: T[],
  count: number,
): T[] {
  const target = parse(hex);

  if (!target) {
    throw new Error(`Invalid input color: ${hex}`);
  }

  return palette
    .map((color) => {
      const candidate = parse(color.hex);

      if (!candidate) {
        throw new Error(`Invalid color in palette: ${color.hex}`);
      }

      return {
        color,
        distance: distance(target, candidate),
      };
    })
    .sort((a, b) => a.distance - b.distance)
    .slice(0, count)
    .map(({ color }) => color);
}
