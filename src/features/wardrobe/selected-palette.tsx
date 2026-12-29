import type { WadaColor } from "@/features/analysis/analyze-pixels";
import { PaletteBar } from "@/features/wardrobe/palette-bar";
import colors from "@/lib/color/colors.json";
import { getPalettes } from "@/lib/color/combinations";

/* The first palette of a color, with the line that explains it. */
export function SelectedPalette({ selected }: { selected: WadaColor }) {
  const [first, ...others] = getPalettes(selected, colors);

  if (!first) return null;

  return (
    <div className="space-y-3">
      <PaletteBar
        blocks={first.colors.map(({ name, hex }) => ({
          name,
          hex,
          shown: name === selected.name,
        }))}
      />
      <p aria-live="polite" className="text-sm text-muted">
        Wada combination {first.id}
        {others.length > 0 &&
          `, one of ${others.length + 1} with ${selected.name}`}
        .
      </p>
    </div>
  );
}
