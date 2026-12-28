import type { WadaColor } from "@/features/analysis/analyze-pixels";
import { ColorPicker } from "@/features/analysis/color-picker";
import { PaletteBar } from "@/features/wardrobe/palette-bar";
import colors from "@/lib/color/colors.json";
import { getPalettes } from "@/lib/color/combinations";

type Props = {
  dominantHex: string;
  selected: WadaColor;
  onSelect: (color: WadaColor) => void;
};

/* Palettes of the selected color, with the color picker after the first one. */
export function AnalysisResult({ dominantHex, selected, onSelect }: Props) {
  const [first, ...others] = getPalettes(selected, colors).map((palette) => ({
    id: palette.id,
    blocks: palette.colors.map(({ name, hex }) => ({
      name,
      hex,
      shown: name === selected.name,
    })),
  }));

  return (
    <div className="space-y-3 pb-4">
      {first && (
        <>
          <PaletteBar blocks={first.blocks} />
          <p aria-live="polite" className="text-sm text-muted">
            Wada combination {first.id}
            {others.length > 0 &&
              `, one of ${others.length + 1} with ${selected.name}`}
            .
          </p>
        </>
      )}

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
