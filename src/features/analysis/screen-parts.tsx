import type { ChangeEvent, ReactNode } from "react";

export function ScreenHeader({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <header className="flex min-h-17 items-center gap-3 py-3">
      {action}
      <h1 className="text-[1.0625rem] font-extrabold">{title}</h1>
    </header>
  );
}

const ICONS = {
  close: "M6 6l12 12M18 6 6 18",
  back: "m15 18-6-6 6-6",
};

export function HeaderButton({
  icon,
  label,
  onClick,
  disabled,
}: {
  icon: keyof typeof ICONS;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-surface pr-4 pl-3 text-[0.9375rem] font-medium disabled:cursor-default disabled:opacity-50"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={ICONS[icon]} />
      </svg>
      {label}
    </button>
  );
}

export function StepBar({ step }: { step: 1 | 2 }) {
  return (
    <div
      role="img"
      aria-label={`Step ${step} of 2`}
      className="flex items-center gap-1.5 pb-3"
    >
      <span className="h-1 flex-1 rounded-full bg-foreground" />
      <span
        className={`h-1 flex-1 rounded-full ${step === 2 ? "bg-foreground" : "bg-surface"}`}
      />
      <span className="ml-1.5 text-xs text-muted">{step} of 2</span>
    </div>
  );
}

/* Stays above the bottom bar while the screen scrolls. */
export function ScreenFooter({ children }: { children: ReactNode }) {
  return (
    <div className="sticky bottom-(--bottom-bar-height) -mx-4 mt-auto flex flex-col gap-2 border-t border-foreground/15 bg-background px-4 py-2.5">
      {children}
    </div>
  );
}

function PhotoInput({
  label,
  capture,
  className,
  onChange,
}: {
  label: string;
  capture?: "environment";
  className: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label className={className}>
      {label}
      <input
        type="file"
        accept="image/*"
        capture={capture}
        onChange={onChange}
        className="sr-only"
      />
    </label>
  );
}

/* Android opens only the gallery without "capture", so the camera needs its own button. */
export function PhotoButtons({
  onChange,
}: {
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <>
      <PhotoInput
        label="Take photo"
        capture="environment"
        onChange={onChange}
        className="button-primary hidden pointer-coarse:inline-flex"
      />
      <PhotoInput
        label="Choose from gallery"
        onChange={onChange}
        className="button-primary pointer-coarse:button-secondary"
      />
    </>
  );
}
