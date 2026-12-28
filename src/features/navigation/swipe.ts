export type SwipeDirection = "left" | "right" | "down";

/* Shorter movements are taps or hesitations. */
const MIN_DISTANCE = 60;
/* How much one axis must prevail, so that diagonal scrolls do not count. */
const AXIS_RATIO = 1.5;

export function getSwipeDirection(
  dx: number,
  dy: number,
): SwipeDirection | null {
  const x = Math.abs(dx);
  const y = Math.abs(dy);

  if (x >= MIN_DISTANCE && x > y * AXIS_RATIO) {
    return dx < 0 ? "left" : "right";
  }

  if (dy >= MIN_DISTANCE && y > x * AXIS_RATIO) return "down";

  return null;
}

/* The sections sit side by side, in the order of the bottom bar. */
export function getSwipeTarget(
  pathname: string,
  direction: SwipeDirection | null,
): "/wardrobe" | "/analyze" | null {
  if (pathname === "/wardrobe" && direction === "left") return "/analyze";
  if (pathname === "/analyze" && direction === "right") return "/wardrobe";

  return null;
}
