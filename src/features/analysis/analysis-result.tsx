import { ColorPicker } from "@/features/analysis/color-picker";
import { PaletteBar } from "@/features/wardrobe/palette-bar";
import { SelectedPalette } from "@/features/wardrobe/selected-palette";
import { getPalettes } from "@/lib/color/combinations";
import type { GarmentColor } from "@/lib/color/palette";
import { COLORS } from "@/lib/color/palette";

type Props = {
  dominantHex: string;
  selected: GarmentColor;
  onSelect: (color: GarmentColor) => void;
};

/* Palettes of the selected color, with the color picker after the first one. */
export function AnalysisResult({ dominantHex, selected, onSelect }: Props) {
  const [, ...others] = getPalettes(selected, COLORS).map((palette) => ({
    id: palette.id,
    blocks: palette.colors.map(({ name, hex }) => ({
      name,
      hex,
      shown: name === selected.name,
    })),
  }));

  return (
    <div className="space-y-3 pb-4">
      <SelectedPalette selected={selected} />

      <ColorPicker
        dominantHex={dominantHex}
        selected={selected}
        onSelect={onSelect}
      />

      {others.length > 0 && (
        <section className="space-y-3 pt-2">
          <h2 className="text-[1.1875rem] font-extrabold">More palettes</h2>
          {others.map((palette) => (
            <div key={palette.id} className="space-y-1">
              <PaletteBar blocks={palette.blocks} />
              <p className="text-xs text-muted">
                Wada combination {palette.id}
              </p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
