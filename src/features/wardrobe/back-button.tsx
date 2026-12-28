import Link from "next/link";

export function BackButton() {
  return (
    <Link
      href="/wardrobe"
      aria-label="Back to wardrobe"
      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface"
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
        <path d="m15 18-6-6 6-6" />
      </svg>
    </Link>
  );
}
