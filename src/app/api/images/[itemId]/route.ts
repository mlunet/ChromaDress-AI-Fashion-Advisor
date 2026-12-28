import { z } from "zod";

import { getItem } from "@/features/wardrobe/queries";
import { getImage } from "@/lib/storage";

const paramsSchema = z.object({
  itemId: z.uuid(),
});

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ itemId: string }> },
) {
  const { itemId } = await params;

  const parsed = paramsSchema.safeParse({ itemId });

  if (!parsed.success) {
    return new Response(null, { status: 404 });
  }

  const start = performance.now();
  const item = await getItem(itemId);
  const itemDone = performance.now();

  if (!item) {
    return new Response(null, { status: 404 });
  }

  const image = await getImage(item.imageKey);
  const imageDone = performance.now();

  if (!image) {
    return new Response(null, { status: 404 });
  }

  return new Response(image.body, {
    headers: {
      "Content-Type": image.contentType,
      "Cache-Control": "private, max-age=31536000, immutable",
      "Server-Timing": `item;dur=${Math.round(itemDone - start)}, r2;dur=${Math.round(imageDone - itemDone)}`,
    },
  });
}
