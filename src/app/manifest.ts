import type { MetadataRoute } from "next";

// Dark background of the app, also behind the icon: the splash screen shows
// only the fan. A manifest takes one color, it cannot follow the system theme.
const BACKGROUND = "#0b1d1b";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "ChromaDress",
    short_name: "ChromaDress",
    description:
      "Find what in your wardrobe goes with a garment, using Sanzo Wada's color combinations.",
    lang: "en",
    // "/" only redirects here, so open it directly.
    start_url: "/wardrobe",
    display: "standalone",
    background_color: BACKGROUND,
    theme_color: BACKGROUND,
    // The drawing stays inside the maskable safe zone, so one file serves both.
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
