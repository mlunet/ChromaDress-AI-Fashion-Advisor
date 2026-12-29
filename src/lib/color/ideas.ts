import { converter } from "culori";
import {
  findHarmony,
  type Harmony,
  hueDifference,
  isNeutral,
} from "@/lib/color/harmonies";
import { EXTRA_COLORS, type GarmentColor } from "@/lib/color/palette";

/* A color to look for: nothing in the wardrobe has it yet. */
export type ColorIdea = {
  color: GarmentColor;
  harmony: Harmony;
};

const MAX_IDEAS = 4;
const RULES: Harmony[] = ["tone", "neighbor", "contrast", "neutral"];

const toLch = converter("lch65");

/* Lower is better: how far a pair is from the typical example of its rule. */
function score(harmony: Harmony, own: string, other: string): number {
  const first = toLch(own);
  const second = toLch(other);

  const lightness = Math.abs((first?.l ?? 0) - (second?.l ?? 0));
  const hue =
    first?.h === undefined || second?.h === undefined
      ? 0
      : hueDifference(first.h, second.h);

  switch (harmony) {
    case "tone":
      return hue + Math.abs(lightness - 30);
    case "neighbor":
      return Math.abs(hue - 30) + Math.abs(lightness - 25);
    case "contrast":
      return Math.abs(hue - 180) + Math.abs(lightness - 25);
    case "neutral":
      return Math.abs(lightness - 40);
  }
}

export function getColorIdeas(
  own: GarmentColor,
  owned: Set<string>,
  candidates: GarmentColor[] = EXTRA_COLORS,
): ColorIdea[] {
  const ranked = candidates
    .flatMap((color) => {
      if (color.name === own.name || owned.has(color.name)) return [];

      const harmony = findHarmony(own, color);
      if (!harmony) return [];

      return [{ color, harmony, score: score(harmony, own.hex, color.hex) }];
    })
    .sort((a, b) => a.score - b.score);

  // A neutral goes with anything: offer one color per family instead.
  const picked = isNeutral(own)
    ? ranked
        .filter(
          (idea, index) =>
            ranked.findIndex(
              (other) => other.color.swatch === idea.color.swatch,
            ) === index,
        )
        .slice(0, MAX_IDEAS)
    : RULES.flatMap((rule) => {
        const best = ranked.find((idea) => idea.harmony === rule);

        return best ? [best] : [];
      });

  return picked.map(({ color, harmony }) => ({ color, harmony }));
}
