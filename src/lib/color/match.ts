import { differenceCiede2000 } from "culori";
import {
  getPalettes,
  type PaletteColorWithCombinations,
} from "@/lib/color/combinations";
import { findNearestColor } from "@/lib/color/nearest";

export const MATCH_TOLERANCE = 5;

export type ColorMatch = {
  partnerName: string;
  distance: number;
  combinationId: number;
};

const difference = differenceCiede2000();

export function findColorMatch<T extends PaletteColorWithCombinations>(
  target: T,
  candidate: T,
  palette: T[],
  tolerance = MATCH_TOLERANCE,
): ColorMatch | null {
  const targetPalettes = getPalettes(target, palette);

  const partners = targetPalettes
    .flatMap((p) => p.colors)
    .filter((color) => color.name !== target.name);

  if (partners.length === 0) return null;

  const nearest = findNearestColor(candidate.hex, partners);

  const distance = difference(candidate.hex, nearest.hex);

  if (distance > tolerance) {
    return null;
  }

  const matchingPalette = targetPalettes.find((p) =>
    p.colors.some((color) => color.name === nearest.name),
  );

  if (!matchingPalette) return null;

  return {
    partnerName: nearest.name,
    distance,
    combinationId: matchingPalette.id,
  };
}
