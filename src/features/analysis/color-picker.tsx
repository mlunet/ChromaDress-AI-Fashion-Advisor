"use client";

import { useId } from "react";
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

type OptionsProps = {
  name: string;
  options: WadaColor[];
  selected: WadaColor;
  onSelect: (color: WadaColor) => void;
};

function Options({ name, options, selected, onSelect }: OptionsProps) {
  return (
    <div className="flex flex-wrap gap-3 p-1">
      {options.map((color) => (
        <label key={color.name} title={color.name} className="cursor-pointer">
          <input
            type="radio"
            name={name}
            value={color.name}
            checked={color.name === selected.name}
            onChange={() => onSelect(color)}
            className="peer sr-only"
          />
          <span
            className="block size-10 rounded-full border border-neutral-400 peer-checked:ring-2 peer-checked:ring-current peer-checked:ring-offset-2 peer-checked:ring-offset-background peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-disabled:cursor-default"
            style={{ backgroundColor: color.hex }}
          />
          <span className="sr-only">{color.name}</span>
        </label>
      ))}
    </div>
  );
}

type Props = {
  dominantHex: string;
  selected: WadaColor;
  onSelect: (color: WadaColor) => void;
  disabled: boolean;
};

export function ColorPicker({
  dominantHex,
  selected,
  onSelect,
  disabled,
}: Props) {
  const id = useId();
  const nearest = findNearestColors(dominantHex, colors, 8);
  const shared = { selected, onSelect };

  return (
    <fieldset disabled={disabled} className="space-y-3 disabled:opacity-50">
      <legend className="mb-2 text-sm">Not quite right? Pick another</legend>

      <Options name={`${id}-nearest`} options={nearest} {...shared} />

      <details>
        <summary className="cursor-pointer text-sm underline">
          All colors
        </summary>
        <div className="mt-3 space-y-3">
          {FAMILIES.map((family) => (
            <div key={family.label}>
              <p className="mb-1 text-sm">{family.label}</p>
              <Options name={`${id}-all`} options={family.colors} {...shared} />
            </div>
          ))}
        </div>
      </details>
    </fieldset>
  );
}
