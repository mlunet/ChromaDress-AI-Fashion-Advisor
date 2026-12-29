"use client";

import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { useId, useRef, useState, useTransition } from "react";
import { deleteItem } from "@/features/wardrobe/actions";

export function ItemMenu({ itemId }: { itemId: string }) {
  const menuId = useId();
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleDelete() {
    setError(null);

    startTransition(async () => {
      try {
        const result = await deleteItem(itemId);

        if (!result.success) {
          setError(result.error);
        }
      } catch (caught) {
        unstable_rethrow(caught);
        setError("Unable to delete garment. Please try again.");
      }
    });
  }

  return (
    <>
      <button
        type="button"
        aria-label="Garment options"
        popoverTarget={menuId}
        className="absolute top-2 right-2 flex size-11 cursor-pointer items-center justify-center rounded-full bg-background [anchor-name:--item-menu]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-6"
          fill="currentColor"
        >
          <circle cx="12" cy="5" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="12" cy="19" r="2" />
        </svg>
      </button>

      <div
        id={menuId}
        popover="auto"
        className="m-auto min-w-52 rounded-[1.25rem] border border-foreground/15 bg-background p-1 text-foreground [position-anchor:--item-menu] supports-[position-area:bottom]:inset-auto supports-[position-area:bottom]:m-0 supports-[position-area:bottom]:mt-2 supports-[position-area:bottom]:[position-area:bottom_span-left]"
      >
        <Link
          href={`/wardrobe/${itemId}/edit`}
          // The hidden page stays in the DOM: close the menu before leaving.
          onClick={(event) =>
            event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()
          }
          className="flex min-h-12 w-full items-center gap-3 rounded-2xl px-3.5 text-[0.9375rem] font-medium"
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
            <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
          </svg>
          Edit
        </Link>
        <button
          type="button"
          popoverTarget={menuId}
          popoverTargetAction="hide"
          onClick={() => dialogRef.current?.showModal()}
          className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-2xl px-3.5 text-[0.9375rem] font-medium"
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
            <path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
          </svg>
          Delete garment
        </button>
      </div>

      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape already closes a modal dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="sheet"
        data-locked={isPending || undefined}
        onClick={(event) => {
          // The content fills the dialog, so only a tap outside targets it.
          if (event.target === event.currentTarget && !isPending) {
            event.currentTarget.close();
          }
        }}
      >
        <div className="flex flex-col gap-2 p-4 pb-6">
          <h2 id={titleId} className="text-[1.1875rem] font-extrabold">
            Delete this garment?
          </h2>
          <p className="mb-2 text-sm text-muted">
            Its photo and color are removed for good.
          </p>
          {error && (
            <p role="alert" className="text-sm">
              {error}
            </p>
          )}
          <button
            type="button"
            onClick={handleDelete}
            disabled={isPending}
            className="button-danger"
          >
            {isPending ? "Deleting..." : "Delete"}
          </button>
          <form method="dialog" className="contents">
            <button
              type="submit"
              disabled={isPending}
              className="button-secondary"
            >
              Keep it
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
