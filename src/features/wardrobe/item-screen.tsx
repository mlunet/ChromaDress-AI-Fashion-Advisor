import Link from "next/link";
import { BackButton } from "@/features/wardrobe/back-button";
import { ItemPhoto } from "@/features/wardrobe/item-photo";
import type { ItemView, MatchView } from "@/features/wardrobe/item-view";
import { PaletteBar } from "@/features/wardrobe/palette-bar";

const HERO_SHAPE = "h-85 rounded-3xl";

// With a match, the two photos sit side by side.
function ItemHero({ item, match }: { item: ItemView; match?: MatchView }) {
  return (
    <div className={`grid gap-2 ${match ? "grid-cols-2" : "grid-cols-1"}`}>
      <ItemPhoto id={item.id} alt={item.title} className={HERO_SHAPE} eager />

      {match && (
        <Link
          href={`/wardrobe/${match.id}`}
          aria-label={`Open ${match.colorName} ${match.category}`}
          className="rounded-3xl"
        >
          <ItemPhoto id={match.id} alt="" className={HERO_SHAPE} eager />
        </Link>
      )}
    </div>
  );
}

function MatchCard({
  match,
  selected = false,
}: {
  match: MatchView;
  selected?: boolean;
}) {
  return (
    <span className="block text-left">
      <ItemPhoto
        id={match.id}
        alt=""
        className={`aspect-square rounded-[0.875rem] ${
          selected ? "ring-2 ring-foreground" : ""
        }`}
      />
      <span className="mt-1.5 block text-xs text-muted capitalize">
        {match.category}
      </span>
      <span className="block text-sm font-extrabold">{match.colorName}</span>
    </span>
  );
}

export function ItemScreen({ view }: { view: ItemView }) {
  const { combination, matches } = view;

  return (
    <div className="space-y-3">
      <header className="flex items-center gap-3">
        <BackButton />
        <h1 className="text-[1.0625rem] font-extrabold">{view.title}</h1>
      </header>

      <ItemHero item={view} />

      <PaletteBar blocks={combination.blocks} />

      <p className="text-sm text-muted">{combination.explanation}</p>

      <section className="space-y-3 pt-3">
        <h2 className="text-[1.1875rem] font-extrabold">Goes well with</h2>

        {matches.length === 0 ? (
          <p className="text-sm text-muted">
            Nothing in your wardrobe matches yet.{" "}
            <Link href="/analyze" className="text-foreground underline">
              Add another garment
            </Link>
          </p>
        ) : (
          <ul className="grid grid-cols-2 gap-x-2 gap-y-4">
            {matches.map((match) => (
              <li key={match.id}>
                <Link
                  href={`/wardrobe/${match.id}`}
                  className="block rounded-[0.875rem]"
                >
                  <MatchCard match={match} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
