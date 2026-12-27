import Link from "next/link";
import { Suspense } from "react";
import { WardrobeGrid } from "@/features/wardrobe/wardrobe-grid";

export default function WardrobePage() {
  return (
    <main className="space-y-4 p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Wardrobe</h1>
        <Link href="/analyze" className="underline">
          Add item
        </Link>
      </header>
      <Suspense fallback={<p>Loading your wardrobe...</p>}>
        <WardrobeGrid />
      </Suspense>
    </main>
  );
}
