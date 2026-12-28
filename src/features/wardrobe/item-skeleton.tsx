import { BackButton } from "@/features/wardrobe/back-button";

export function ItemSkeleton() {
  return (
    <div className="space-y-3">
      <output className="sr-only">Loading garment</output>

      <div className="flex items-center gap-3">
        <BackButton />
        <div
          aria-hidden="true"
          className="h-5 w-48 rounded-full bg-surface motion-safe:animate-pulse"
        />
      </div>

      <div aria-hidden="true" className="space-y-3 motion-safe:animate-pulse">
        <div className="h-85 rounded-3xl bg-surface" />
        <div className="h-16 rounded-[1.25rem] bg-surface" />
        <div className="h-4 w-40 rounded-full bg-surface" />
        <div className="grid grid-cols-2 gap-2 pt-3">
          <div className="aspect-square rounded-[0.875rem] bg-surface" />
          <div className="aspect-square rounded-[0.875rem] bg-surface" />
        </div>
      </div>
    </div>
  );
}
