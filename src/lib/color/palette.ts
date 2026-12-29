import wada from "@/lib/color/colors.json";
import extra from "@/lib/color/extra-colors.json";

export type GarmentColor = {
  name: string;
  hex: string;
  /* Color family, used to group the full list. */
  swatch: number;
  /* Wada combinations: none for the colors added by the app. */
  combinations: number[];
};

/* Plain clothing names for the gaps in Wada's dictionary. */
export const EXTRA_COLORS: GarmentColor[] = extra.map(
  ({ name, hex, swatch }) => ({ name, hex, swatch, combinations: [] }),
);

/* Every color a garment can have. */
export const COLORS: GarmentColor[] = [...wada, ...EXTRA_COLORS];
