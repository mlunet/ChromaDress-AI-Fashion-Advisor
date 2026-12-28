import { Suspense } from "react";
import { ItemDetails } from "@/features/wardrobe/item-details";
import { ItemSkeleton } from "@/features/wardrobe/item-skeleton";

export default function ItemPage({ params }: PageProps<"/wardrobe/[itemId]">) {
  return (
    <main className="mx-auto w-full max-w-md p-4">
      <Suspense fallback={<ItemSkeleton />}>
        {params.then(({ itemId }) => (
          <ItemDetails itemId={itemId} />
        ))}
      </Suspense>
    </main>
  );
}
