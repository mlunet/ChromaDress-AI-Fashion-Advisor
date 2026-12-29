import { WardrobeHeader } from "@/features/wardrobe/wardrobe-header";

export function WardrobeSkeleton() {
  return (
    <div className="space-y-3">
      <WardrobeHeader
        end={
          <div aria-hidden="true" className="size-11 rounded-full bg-surface" />
        }
      />
      <output className="sr-only">Loading your wardrobe</output>
      <div aria-hidden="true" className="space-y-3">
        <div className="flex gap-1 py-1">
          <div className="h-11 w-12 rounded-full bg-surface" />
          <div className="h-11 w-16 rounded-full bg-surface" />
          <div className="h-11 w-20 rounded-full bg-surface" />
        </div>

        <ul className="grid grid-cols-2 gap-x-2 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
          {["first", "second", "third", "fourth"].map((key) => (
            <li key={key}>
              <div className="flex aspect-4/5 items-center justify-center rounded-[0.875rem] bg-surface text-muted">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-8 motion-safe:animate-pulse"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 7h1a2 2 0 0 0 2-2 1 1 0 0 1 1-1h6a1 1 0 0 1 1 1 2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2M9 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0" />
                </svg>
              </div>
              <div className="mt-2 h-3 w-16 rounded-full bg-surface" />
              <div className="mt-2 h-4 w-28 rounded-full bg-surface" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
