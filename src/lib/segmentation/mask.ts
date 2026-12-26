export function applyMask(
  pixels: Uint8ClampedArray,
  mask: Float32Array,
): Uint8ClampedArray {
  const result = new Uint8ClampedArray(pixels);

  let min = Infinity;
  let max = -Infinity;

  for (let i = 0; i < mask.length; i++) {
    if (mask[i] < min) min = mask[i];
    if (mask[i] > max) max = mask[i];
  }

  const divisor = max - min || 1;

  for (let i = 0; i < mask.length; i++) {
    const normalized = (mask[i] - min) / divisor;

    result[i * 4 + 3] = normalized >= 0.5 ? 255 : 0;
  }

  return result;
}
