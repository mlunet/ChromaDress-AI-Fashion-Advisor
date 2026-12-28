import {
  type AnalyzedPixels,
  analyzePixels,
} from "@/features/analysis/analyze-pixels";
import { readPixels } from "@/lib/image/read-pixels";
import { MODEL_SIZE, preloadModel } from "@/lib/segmentation/model";
import { removeBackground } from "@/lib/segmentation/remove-background";

export async function preloadAnalyzer(): Promise<void> {
  await preloadModel();
}

export async function analyzeGarment(image: Blob): Promise<AnalyzedPixels> {
  const imageData = await readPixels(image, MODEL_SIZE);
  const noBackground = await removeBackground(imageData.data);

  return analyzePixels(noBackground);
}
