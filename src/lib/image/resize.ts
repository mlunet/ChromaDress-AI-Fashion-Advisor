import { fitWithin } from "@/lib/image/fit";

export async function resizeImage(file: Blob): Promise<File> {
  const bitmap = await createImageBitmap(file);

  try {
    const { width, height } = fitWithin(bitmap.width, bitmap.height, 1024);

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      throw new Error("Unable to create canvas context");
    }

    ctx.drawImage(bitmap, 0, 0, width, height);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => {
          if (!result) {
            reject(new Error("Unable to resize image"));
            return;
          }

          resolve(result);
        },
        "image/jpeg",
        0.85,
      );
    });

    return new File([blob], "item.jpg", {
      type: "image/jpeg",
    });
  } finally {
    bitmap.close();
  }
}
