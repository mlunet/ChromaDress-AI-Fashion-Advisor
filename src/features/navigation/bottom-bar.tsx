"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  getActiveSection,
  type Section,
} from "@/features/navigation/active-section";
import { SECTION_TRANSITIONS } from "@/features/navigation/section-transition";

const LINKS = [
  {
    section: "wardrobe",
    href: "/wardrobe",
    label: "Wardrobe",
    icon: "M14 6a2 2 0 1 0-4 0c0 1.7.7 3 2 4l8 4.4a2 2 0 0 1 1 1.8v.8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-.8a2 2 0 0 1 1-1.8l8-4.4",
  },
  {
    section: "add-garment",
    href: "/analyze",
    label: "New garment",
    icon: "M5 7h1a2 2 0 0 0 2-2 1 1 0 0 1 1-1h6a1 1 0 0 1 1 1 2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2M9 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  },
] as const;

export function BottomBarLinks({ active }: { active: Section | null }) {
  return (
    <nav
      aria-label="Main"
      style={{ viewTransitionName: "bottom-bar" }}
      className="sticky bottom-0 h-(--bottom-bar-height) border-t border-foreground/15 bg-background"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 px-4 py-2">
        {LINKS.map(({ section, href, label, icon }) => {
          const isActive = section === active;

          return (
            <Link
              key={section}
              href={href}
              transitionTypes={[SECTION_TRANSITIONS[href]]}
              aria-current={isActive ? "true" : undefined}
              className={`flex flex-col items-center gap-1 rounded-[0.875rem] text-xs ${
                isActive ? "font-extrabold" : "font-medium text-muted"
              }`}
            >
              <span
                className={`flex h-8 w-16 items-center justify-center rounded-full ${
                  isActive ? "bg-surface text-accent" : ""
                }`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={icon} />
                </svg>
              </span>
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function BottomBar() {
  const pathname = usePathname();

  return <BottomBarLinks active={getActiveSection(pathname)} />;
}
