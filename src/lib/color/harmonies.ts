import { converter } from "culori";
import extra from "@/lib/color/extra-colors.json";
import type { PaletteColor } from "@/lib/color/nearest";

/*
 * Second level of matches, next to Wada's combinations: simple rules on hue,
 * chroma (how vivid) and lightness.
 */
export type Harmony = "tone" | "neutral" | "neighbor" | "contrast";

export const HARMONY_LIMITS = {
  /* Hues this close belong to the same family. */
  toneHue: 15,
  /* Same family only if clearly lighter or darker, not "almost the same". */
  toneLightness: 20,
  neighborHue: 45,
  neighborLightness: 15,
  contrastHue: 150,
  /* At least one of the two colors must be this quiet. */
  mutedChroma: 30,
  /* In a contrast, neither color may be more vivid than this. */
  contrastChroma: 50,
};

/* Colors that go with most others, by fashion convention. */
const NEUTRAL_NAMES = new Set([
  "White",
  "Black",
  "Neutral Gray",
  "Warm Gray",
  "Mineral Gray",
  "Deep Violet / Plumbeous",
  "Slate Color",
  "Ecru",
  "Fawn",
  "Ivory Buff",
  "Dark Tyrian Blue",
  "Deep Indigo",
  ...extra.filter((color) => color.neutral).map((color) => color.name),
]);

const toLch = converter("lch65");

export function isNeutral(color: PaletteColor): boolean {
  return NEUTRAL_NAMES.has(color.name);
}

export function hueDifference(a: number, b: number): number {
  const difference = Math.abs(a - b) % 360;

  return difference > 180 ? 360 - difference : difference;
}

export function findHarmony(a: PaletteColor, b: PaletteColor): Harmony | null {
  if (a.name === b.name) return "tone";
  if (isNeutral(a) || isNeutral(b)) return "neutral";

  const first = toLch(a.hex);
  const second = toLch(b.hex);

  // Pure grays have no hue, so the hue rules cannot apply.
  if (first?.h === undefined || second?.h === undefined) return null;

  const hue = hueDifference(first.h, second.h);
  const lightness = Math.abs(first.l - second.l);
  const quietest = Math.min(first.c, second.c);
  const loudest = Math.max(first.c, second.c);

  if (hue <= HARMONY_LIMITS.toneHue) {
    return lightness >= HARMONY_LIMITS.toneLightness ? "tone" : null;
  }

  if (quietest > HARMONY_LIMITS.mutedChroma) return null;

  if (hue <= HARMONY_LIMITS.neighborHue) {
    return lightness >= HARMONY_LIMITS.neighborLightness ? "neighbor" : null;
  }

  if (
    hue >= HARMONY_LIMITS.contrastHue &&
    loudest <= HARMONY_LIMITS.contrastChroma
  ) {
    return "contrast";
  }

  return null;
}

/* Short label for a card. */
export function harmonyLabel(harmony: Harmony, other: PaletteColor): string {
  switch (harmony) {
    case "tone":
      return "Same family";
    case "neighbor":
      return "Neighboring";
    case "contrast":
      return "Soft contrast";
    case "neutral":
      return isNeutral(other) ? "Neutral" : "With a neutral";
  }
}

/* One sentence saying why the two colors work together. */
export function explainHarmony(
  harmony: Harmony,
  own: PaletteColor,
  other: PaletteColor,
): string {
  switch (harmony) {
    case "tone":
      return own.name === other.name
        ? "Same family: the same color on both."
        : "Same family: one hue, lighter and darker.";
    case "neighbor":
      return "Neighboring: colors close on the wheel, one of them muted.";
    case "contrast":
      return "Soft contrast: nearly opposite colors, one of them muted.";
    case "neutral": {
      const neutral = isNeutral(other) ? other : own;

      return `${neutral.name} is a neutral: it goes with most colors.`;
    }
  }
}
