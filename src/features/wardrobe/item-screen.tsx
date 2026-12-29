"use client";

import Link from "next/link";
import { useState } from "react";
import { BackButton } from "@/features/wardrobe/back-button";
import { ColorIdeas } from "@/features/wardrobe/color-ideas";
import { ItemMenu } from "@/features/wardrobe/item-menu";
import { ItemPhoto } from "@/features/wardrobe/item-photo";
import type { ItemView, MatchView } from "@/features/wardrobe/item-view";
import { PaletteBar } from "@/features/wardrobe/palette-bar";

const HERO_SHAPE = "h-85 rounded-3xl";

function ItemHero({ item, match }: { item: ItemView; match?: MatchView }) {
  // The last selected match stays on screen while its photo closes.
  const [lastMatch, setLastMatch] = useState(match);
  if (match && match !== lastMatch) setLastMatch(match);

  const shown = match ?? lastMatch;

  return (
    <div className="flex">
      <div className="min-w-0 flex-1 relative">
        <ItemPhoto id={item.id} alt={item.title} className={HERO_SHAPE} eager />
        <ItemMenu itemId={item.id} />
      </div>

      {shown && (
        <Link
          href={`/wardrobe/${shown.id}`}
          aria-label={`Open ${shown.name ?? `${shown.colorName} ${shown.category}`}`}
          inert={!match}
          className={`min-w-0 basis-0 overflow-hidden rounded-3xl transition-[flex-grow,margin,opacity] duration-300 ease-out starting:ml-0 starting:grow-0 starting:opacity-0 ${
            match ? "ml-2 grow opacity-100" : "ml-0 grow-0 opacity-0"
          }`}
        >
          {/* The key restarts the fade when another match is selected. */}
          <ItemPhoto
            key={shown.id}
            id={shown.id}
            alt=""
            className={`${HERO_SHAPE} animate-fade-in`}
            eager
          />
        </Link>
      )}
    </div>
  );
}

function MatchCard({
  match,
  reason,
  selected = false,
}: {
  match: MatchView;
  reason?: string;
  selected?: boolean;
}) {
  return (
    <span className="block text-left">
      <ItemPhoto
        id={match.id}
        alt=""
        className={`aspect-square rounded-[0.875rem] ring-2 transition-shadow duration-200 ease-out ${
          selected ? "ring-foreground" : "ring-transparent"
        }`}
      />
      <span
        className={`mt-1.5 block text-xs wrap-break-word text-muted ${match.name ? "" : "capitalize"}`}
      >
        {match.name ?? match.category}
      </span>
      <span className="block text-sm font-extrabold">{match.colorName}</span>
      {reason && <span className="block text-xs text-muted">{reason}</span>}
    </span>
  );
}

function MatchGrid({
  title,
  matches,
  selectedId,
  onSelect,
}: {
  title: string;
  matches: (MatchView & { reason?: string })[];
  selectedId: string | null;
  onSelect: (matchId: string) => void;
}) {
  return (
    <section className="space-y-3 pt-3">
      <h2 className="text-[1.1875rem] font-extrabold">{title}</h2>

      <ul className="grid grid-cols-2 gap-x-2 gap-y-4">
        {matches.map((match) => {
          const selected = match.id === selectedId;

          return (
            <li key={match.id}>
              <button
                type="button"
                className="block w-full cursor-pointer rounded-[0.875rem]"
                onClick={() => onSelect(match.id)}
                aria-pressed={selected}
              >
                <MatchCard
                  match={match}
                  reason={match.reason}
                  selected={selected}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* The two photos are at the top: bring them into view. */
function scrollToPhotos() {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
}

export function ItemScreen({ view }: { view: ItemView }) {
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);

  const { combination, matches, alsoWorks } = view;

  const selectedMatch = [...matches, ...alsoWorks].find(
    (match) => match.id === selectedMatchId,
  );

  const displayedCombination = selectedMatch?.combination ?? combination;

  function handleMatchClick(matchId: string) {
    const selecting = matchId !== selectedMatchId;

    setSelectedMatchId(selecting ? matchId : null);
    if (selecting) scrollToPhotos();
  }

  return (
    <div className="space-y-3">
      <header className="flex items-center gap-3">
        <BackButton />
        <div className="min-w-0">
          <h1 className="text-[1.0625rem] font-extrabold wrap-break-word">
            {view.title}
          </h1>
          {view.subtitle && (
            <p className="text-xs text-muted">{view.subtitle}</p>
          )}
        </div>
      </header>

      <ItemHero item={view} match={selectedMatch} />

      <PaletteBar blocks={displayedCombination.blocks} />

      <p aria-live="polite" className="text-sm text-muted">
        {displayedCombination.explanation}
      </p>

      {matches.length > 0 && (
        <MatchGrid
          title="Goes well with"
          matches={matches}
          selectedId={selectedMatchId}
          onSelect={handleMatchClick}
        />
      )}

      {alsoWorks.length > 0 && (
        <MatchGrid
          title="Also works"
          matches={alsoWorks}
          selectedId={selectedMatchId}
          onSelect={handleMatchClick}
        />
      )}

      {matches.length === 0 && alsoWorks.length === 0 && (
        <p className="pt-3 text-sm text-muted">
          Nothing in your wardrobe matches yet.{" "}
          <Link href="/analyze" className="text-foreground underline">
            Add another garment
          </Link>
        </p>
      )}

      {view.ideas.length > 0 && (
        <ColorIdeas itemId={view.id} title={view.title} ideas={view.ideas} />
      )}
    </div>
  );
}
