export function fitWithin(width: number, height: number, maxSide: number) {
  const scaleFactor = Math.min(1, maxSide / Math.max(width, height));

  const scaledWidth = Math.max(1, Math.round(scaleFactor * width));
  const scaledHeight = Math.max(1, Math.round(scaleFactor * height));

  return { width: scaledWidth, height: scaledHeight };
}
