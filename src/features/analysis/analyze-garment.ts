import {
  type AnalyzedPixels,
  analyzePixels,
} from "@/features/analysis/analyze-pixels";
import { readPixels } from "@/lib/image/read-pixels";

export async function analyzeGarment(image: Blob): Promise<AnalyzedPixels> {
  const imageData = await readPixels(image);

  return analyzePixels(imageData.data);
}
