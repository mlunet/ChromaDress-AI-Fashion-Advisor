const MEAN = [0.485, 0.456, 0.406];
const STD = [0.229, 0.224, 0.225];

export function toInputTensor(pixels: Uint8ClampedArray): Float32Array {
  const pixelCount = pixels.length / 4;
  const tensor = new Float32Array(3 * pixelCount);

  let max = 0;

  for (let i = 0; i < pixels.length; i += 4) {
    max = Math.max(max, pixels[i], pixels[i + 1], pixels[i + 2]);
  }

  const divisor = max === 0 ? 1 : max;

  for (let i = 0; i < pixels.length; i += 4) {
    const p = i / 4;

    tensor[p] = (pixels[i] / divisor - MEAN[0]) / STD[0];
    tensor[pixelCount + p] = (pixels[i + 1] / divisor - MEAN[1]) / STD[1];
    tensor[2 * pixelCount + p] = (pixels[i + 2] / divisor - MEAN[2]) / STD[2];
  }

  return tensor;
}
