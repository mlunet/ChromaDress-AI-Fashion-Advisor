import Link from "next/link";
import { Suspense } from "react";
import { ItemDetails } from "@/features/wardrobe/item-details";

export default function ItemPage({ params }: PageProps<"/wardrobe/[itemId]">) {
  return (
    <main className="space-y-4 p-6">
      <Link href="/wardrobe" className="underline">
        Back to wardrobe
      </Link>
      <Suspense fallback={<p>Loading item...</p>}>
        {params.then(({ itemId }) => (
          <ItemDetails itemId={itemId} />
        ))}
      </Suspense>
    </main>
  );
}
