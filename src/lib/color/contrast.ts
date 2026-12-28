import { wcagContrast } from "culori";

export function textColorOn(hex: string): "#000000" | "#ffffff" {
  const contrastWhite = wcagContrast(hex, "#ffffff");
  const contrastBlack = wcagContrast(hex, "#000000");

  return contrastBlack >= contrastWhite ? "#000000" : "#ffffff";
}
