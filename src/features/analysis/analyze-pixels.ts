import { getPalettes, type PaletteElement } from "@/lib/color/combinations";
import { getDominantColor } from "@/lib/color/dominant";
import { findNearestColor } from "@/lib/color/nearest";
import { COLORS, type GarmentColor } from "@/lib/color/palette";

export type AnalyzedPixels = {
  dominantHex: string;
  color: GarmentColor;
  palettes: PaletteElement<GarmentColor>[];
};

export function analyzePixels(pixels: Uint8ClampedArray): AnalyzedPixels {
  const dominantHex = getDominantColor(pixels);
  const color = findNearestColor(dominantHex, COLORS);
  const palettes = getPalettes(color, COLORS);

  return {
    dominantHex,
    color,
    palettes,
  };
}
