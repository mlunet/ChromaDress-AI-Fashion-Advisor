import colors from "@/lib/color/colors.json";
import { getPalettes, type PaletteElement } from "@/lib/color/combinations";
import { getDominantColor } from "@/lib/color/dominant";
import { findNearestColor } from "@/lib/color/nearest";

export type WadaColor = (typeof colors)[number];

export type AnalyzedPixels = {
  dominantHex: string;
  color: WadaColor;
  palettes: PaletteElement<WadaColor>[];
};

export function analyzePixels(pixels: Uint8ClampedArray): AnalyzedPixels {
  const dominantHex = getDominantColor(pixels);
  const color = findNearestColor(dominantHex, colors);
  const palettes = getPalettes(color, colors);

  return {
    dominantHex,
    color,
    palettes,
  };
}
