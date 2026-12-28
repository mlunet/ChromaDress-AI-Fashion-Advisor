"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  getActiveSection,
  type Section,
} from "@/features/navigation/active-section";

const LINKS = [
  { section: "wardrobe", href: "/wardrobe", label: "Wardrobe" },
  { section: "add-garment", href: "/analyze", label: "Add garment" },
] as const;

export function BottomBarLinks({ active }: { active: Section | null }) {
  return (
    <nav
      aria-label="Main"
      className="sticky bottom-0 mx-auto grid w-full max-w-md grid-cols-2 gap-2 bg-background px-4 pt-2 pb-3.5"
    >
      {LINKS.map(({ section, href, label }) => (
        <Link
          key={section}
          href={href}
          aria-current={section === active ? "true" : undefined}
          className={section === active ? "button-primary" : "button-secondary"}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function BottomBar() {
  const pathname = usePathname();

  return <BottomBarLinks active={getActiveSection(pathname)} />;
}
