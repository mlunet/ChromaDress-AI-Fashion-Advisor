import type { PaletteColor } from "@/lib/color/nearest";

export type PaletteColorWithCombinations = PaletteColor & {
  combinations: number[];
};
export type PaletteElement<T> = {
  id: number;
  colors: T[];
};

export function getPalettes<T extends PaletteColorWithCombinations>(
  color: T,
  palette: T[],
): PaletteElement<T>[] {
  return color.combinations.map((id) => ({
    id,
    colors: palette.filter((item) => item.combinations.includes(id)),
  }));
}
