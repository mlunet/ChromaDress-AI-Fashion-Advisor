import { Suspense } from "react";
import { UserMenu } from "@/features/auth/user-menu";
import { SectionTransition } from "@/features/navigation/section-transition";
import { WardrobeGrid } from "@/features/wardrobe/wardrobe-grid";
import { WardrobeSkeleton } from "@/features/wardrobe/wardrobe-skeleton";

export default function WardrobePage() {
  return (
    <SectionTransition>
      <main className="space-y-3 p-4">
        <header className="flex items-center justify-between">
          <h1 className="text-[1.1875rem] font-extrabold">Wardrobe</h1>
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="size-11 rounded-full bg-surface"
              />
            }
          >
            <UserMenu />
          </Suspense>
        </header>
        <Suspense fallback={<WardrobeSkeleton />}>
          <WardrobeGrid />
        </Suspense>
      </main>
    </SectionTransition>
  );
}
