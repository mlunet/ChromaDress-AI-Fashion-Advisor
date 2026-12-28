export function WardrobeSkeleton() {
  return (
    <>
      <output className="sr-only">Loading your wardrobe</output>
      <ul
        aria-hidden="true"
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        {["first", "second", "third", "fourth"].map((key) => (
          <li key={key} className="space-y-2 motion-safe:animate-pulse">
            <div className="aspect-square rounded-[0.875rem] bg-surface" />
            <div className="h-4 w-16 rounded-full bg-surface" />
            <div className="h-4 w-24 rounded-full bg-surface" />
          </li>
        ))}
      </ul>
    </>
  );
}
