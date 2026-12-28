import { Suspense } from "react";
import { WardrobeGrid } from "@/features/wardrobe/wardrobe-grid";

export default function WardrobePage() {
  return (
    <main className="space-y-4 p-6">
      <h1 className="text-xl font-semibold">Wardrobe</h1>
      <Suspense fallback={<p>Loading your wardrobe...</p>}>
        <WardrobeGrid />
      </Suspense>
    </main>
  );
}
