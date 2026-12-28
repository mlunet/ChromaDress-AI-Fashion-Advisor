import { Suspense } from "react";
import { WardrobeGrid } from "@/features/wardrobe/wardrobe-grid";
import { WardrobeSkeleton } from "@/features/wardrobe/wardrobe-skeleton";

export default function WardrobePage() {
  return (
    <main className="space-y-4 p-6">
      <h1 className="text-xl font-semibold">Wardrobe</h1>
      <Suspense fallback={<WardrobeSkeleton />}>
        <WardrobeGrid />
      </Suspense>
    </main>
  );
}
