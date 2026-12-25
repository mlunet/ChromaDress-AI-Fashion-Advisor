import { fitWithin } from "@/lib/image/fit";

export async function readPixels(
  file: Blob,
  maxSide = 512,
): Promise<ImageData> {
  const bitmap = await createImageBitmap(file);
  const fitImage = fitWithin(bitmap.width, bitmap.height, maxSide);

  const canvas = document.createElement("canvas");
  canvas.width = fitImage.width;
  canvas.height = fitImage.height;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context not available");
  ctx.drawImage(bitmap, 0, 0, fitImage.width, fitImage.height);

  bitmap.close();

  return ctx.getImageData(0, 0, fitImage.width, fitImage.height);
}
