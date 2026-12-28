"use client";

import { useId, useRef } from "react";
import type { WadaColor } from "@/features/analysis/analyze-pixels";
import colors from "@/lib/color/colors.json";
import { findNearestColors } from "@/lib/color/nearest";

const FAMILIES = [
  "Pinks and reds",
  "Yellows and browns",
  "Greens",
  "Blues",
  "Purples",
  "Neutrals",
].map((label, swatch) => ({
  label,
  colors: colors.filter((color) => color.swatch === swatch),
}));

const OPTION =
  "relative flex w-18 shrink-0 cursor-pointer flex-col items-center gap-1.5 text-center text-xs leading-tight";
const DOT =
  "block size-11 rounded-full border border-foreground/15 ring-offset-2 ring-offset-background";

type Props = {
  dominantHex: string;
  selected: WadaColor;
  onSelect: (color: WadaColor) => void;
};

export function ColorPicker({ dominantHex, selected, onSelect }: Props) {
  const name = useId();
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nearest = findNearestColors(dominantHex, colors, 8);

  // A color picked from the full list must also show up in the row.
  const options = nearest.some((color) => color.name === selected.name)
    ? nearest
    : [selected, ...nearest];

  return (
    <fieldset className="min-w-0 pt-1">
      <legend className="text-[1.1875rem] font-extrabold">Color</legend>
      <p className="mb-1 text-sm text-muted">Not quite right? Pick another.</p>

      <div className="-mx-4 flex gap-1 overflow-x-auto px-4 py-1.5 [scrollbar-width:none]">
        {options.map((color) => (
          <label key={color.name} className={OPTION}>
            <input
              type="radio"
              name={name}
              value={color.name}
              checked={color.name === selected.name}
              onChange={() => onSelect(color)}
              className="peer sr-only"
            />
            <span
              className={`${DOT} peer-checked:ring-2 peer-checked:ring-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4`}
              style={{ backgroundColor: color.hex }}
            />
            <span className="peer-checked:font-extrabold">{color.name}</span>
          </label>
        ))}

        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className={OPTION}
        >
          <span className="flex size-11 items-center justify-center rounded-full bg-surface">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 5h4v4H5zM15 5h4v4h-4zM5 15h4v4H5zM15 15h4v4h-4z" />
            </svg>
          </span>
          All colors
        </button>
      </div>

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
        <div className="px-4 pb-6">
          <div className="sticky top-0 z-10 flex items-center justify-between bg-background py-3">
            <h2 id={titleId} className="text-[1.1875rem] font-extrabold">
              All colors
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

          {FAMILIES.map((family) => (
            <div key={family.label} className="mb-4">
              <h3 className="mb-3 text-sm font-extrabold">{family.label}</h3>
              <div className="grid grid-cols-4 justify-items-center gap-x-1 gap-y-3">
                {family.colors.map((color) => {
                  const isSelected = color.name === selected.name;

                  return (
                    <button
                      key={color.name}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        onSelect(color);
                        dialogRef.current?.close();
                      }}
                      className={`${OPTION} self-start ${isSelected ? "font-extrabold" : ""}`}
                    >
                      <span
                        className={`${DOT} ${isSelected ? "ring-2 ring-foreground" : ""}`}
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </dialog>
    </fieldset>
  );
}
