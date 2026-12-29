import { PaletteBar } from "@/features/wardrobe/palette-bar";
import { getPalettes } from "@/lib/color/combinations";
import type { GarmentColor } from "@/lib/color/palette";
import { COLORS } from "@/lib/color/palette";

/* The first palette of a color, with the line that explains it. */
export function SelectedPalette({ selected }: { selected: GarmentColor }) {
  const [first, ...others] = getPalettes(selected, COLORS);

  // Colors added by the app have no Wada combination.
  if (!first) {
    return (
      <div className="space-y-3">
        <PaletteBar
          blocks={[{ name: selected.name, hex: selected.hex, shown: true }]}
        />
        <p aria-live="polite" className="text-sm text-muted">
          Not one of Wada's colors: it is paired by color rules.
        </p>
      </div>
    );
  }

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
