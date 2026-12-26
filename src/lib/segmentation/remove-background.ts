import { toInputTensor } from "@/lib/segmentation/input";
import { applyMask } from "@/lib/segmentation/mask";
import { runModel } from "@/lib/segmentation/model";

export async function removeBackground(
  pixels: Uint8ClampedArray,
): Promise<Uint8ClampedArray> {
  const tensor = toInputTensor(pixels);
  const mask = await runModel(tensor);

  return applyMask(pixels, mask);
}
