import { Suspense } from "react";
import { UserMenu } from "@/features/auth/user-menu";
import { SectionTransition } from "@/features/navigation/section-transition";
import { WardrobeGrid } from "@/features/wardrobe/wardrobe-grid";
import { WardrobeSkeleton } from "@/features/wardrobe/wardrobe-skeleton";

export default function WardrobePage() {
  return (
    <SectionTransition>
      <main className="p-4">
        <Suspense fallback={<WardrobeSkeleton />}>
          <WardrobeGrid
            account={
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
            }
          />
        </Suspense>
      </main>
    </SectionTransition>
  );
}
