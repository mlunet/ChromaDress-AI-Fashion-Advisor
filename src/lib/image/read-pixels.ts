export async function readPixels(file: Blob, size: number): Promise<ImageData> {
  const bitmap = await createImageBitmap(file);

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context not available");
  ctx.drawImage(bitmap, 0, 0, size, size);

  bitmap.close();

  return ctx.getImageData(0, 0, size, size);
}
