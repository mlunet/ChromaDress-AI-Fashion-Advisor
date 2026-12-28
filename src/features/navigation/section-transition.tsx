import { type ReactNode, ViewTransition } from "react";

/* Transition type to use when going to a section: the way the content moves. */
export const SECTION_TRANSITIONS = {
  "/analyze": "slide-left",
  "/wardrobe": "slide-right",
} as const;

/* Only navigations tagged with one of these types animate. */
const CLASSES = {
  "slide-left": "slide-left",
  "slide-right": "slide-right",
  default: "none",
};

/* Wraps a section page. It must be in the page: layouts never enter or exit. */
export function SectionTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={CLASSES} exit={CLASSES} default="none">
      {children}
    </ViewTransition>
  );
}
