"use client";

import { useId, useRef, useState } from "react";
import { ItemPhoto } from "@/features/wardrobe/item-photo";
import type { ColorIdeaView } from "@/features/wardrobe/item-view";
import { PaletteBar } from "@/features/wardrobe/palette-bar";

type Props = {
  itemId: string;
  title: string;
  ideas: ColorIdeaView[];
};

/* Colors that would work with the garment and are not in the wardrobe. */
export function ColorIdeas({ itemId, title, ideas }: Props) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Kept after closing, so the sheet does not change while it slides away.
  const [selectedName, setSelectedName] = useState(ideas[0].name);

  const selected = ideas.find((idea) => idea.name === selectedName) ?? ideas[0];

  function open(name: string) {
    setSelectedName(name);
    dialogRef.current?.showModal();
  }

  return (
    <section className="space-y-3 pt-3">
      <div>
        <h2 className="text-[1.1875rem] font-extrabold">Colors to try</h2>
        <p className="text-sm text-muted">Not in your wardrobe yet</p>
      </div>

      <ul className="grid grid-cols-2 gap-2">
        {ideas.map((idea) => (
          <li key={idea.name}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => open(idea.name)}
              className="flex h-full min-h-16 w-full cursor-pointer items-center gap-2.5 rounded-[1.25rem] bg-surface p-2.5 text-left"
            >
              <span
                aria-hidden="true"
                className="size-10 shrink-0 rounded-full border border-foreground/15"
                style={{ backgroundColor: idea.hex }}
              />
              <span className="min-w-0">
                <span className="block text-sm leading-tight font-extrabold">
                  {idea.name}
                </span>
                <span className="mt-0.5 block text-xs text-muted">
                  {idea.reason}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape already closes a modal dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="sheet max-h-[85dvh]"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
      >
        <div className="space-y-3 px-4 pt-2 pb-6">
          <div className="flex items-center justify-between">
            <h2 id={titleId} className="text-[1.1875rem] font-extrabold">
              {selected.name}
            </h2>
            <form method="dialog">
              <button
                type="submit"
                className="min-h-11 cursor-pointer px-2 text-[0.9375rem] text-muted"
              >
                Close
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <ItemPhoto
              id={itemId}
              alt={title}
              className="h-50 rounded-[1.25rem]"
            />
            <div
              role="img"
              aria-label={`${selected.name} color sample`}
              className="h-50 rounded-[1.25rem] border border-foreground/15"
              style={{ backgroundColor: selected.hex }}
            />
          </div>

          <PaletteBar blocks={selected.combination.blocks} />

          <p className="text-[0.9375rem] font-extrabold">{selected.reason}</p>
          <p className="text-sm text-muted">
            {selected.combination.explanation} This pairing is not from Wada.
          </p>
          <p className="text-sm text-muted">{selected.hint}</p>
        </div>
      </dialog>
    </section>
  );
}
