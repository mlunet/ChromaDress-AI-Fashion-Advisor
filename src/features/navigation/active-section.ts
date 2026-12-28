export type Section = "wardrobe" | "add-garment";

export function getActiveSection(pathname: string): Section | null {
  if (pathname === "/wardrobe" || pathname.startsWith("/wardrobe/")) {
    return "wardrobe";
  }

  if (pathname === "/analyze") {
    return "add-garment";
  }

  return null;
}
