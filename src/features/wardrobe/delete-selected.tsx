"use client";

import { unstable_rethrow } from "next/navigation";
import { useId, useRef, useState, useTransition } from "react";
import { ScreenFooter } from "@/features/analysis/screen-parts";
import { deleteItems } from "@/features/wardrobe/actions";
import { ItemPhoto } from "@/features/wardrobe/item-photo";

type Props = { itemIds: string[]; onDeleted: () => void };

/* The "Delete" button of the selection, with its confirmation. */
export function DeleteSelected({ itemIds, onDeleted }: Props) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const single = itemIds.length === 1;

  function handleOpen() {
    setError(null);
    dialogRef.current?.showModal();
  }

  function handleDelete() {
    setError(null);

    startTransition(async () => {
      try {
        const result = await deleteItems(itemIds);

        if (!result.success) {
          setError(result.error);
          return;
        }

        dialogRef.current?.close();
        onDeleted();
      } catch (caught) {
        unstable_rethrow(caught);
        setError("Unable to delete. Please try again.");
      }
    });
  }

  return (
    <>
      <ScreenFooter>
        <button
          type="button"
          onClick={handleOpen}
          disabled={itemIds.length === 0}
          className="button-secondary"
        >
          Delete
        </button>
      </ScreenFooter>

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
            {single
              ? "Delete this garment?"
              : `Delete ${itemIds.length} garments?`}
          </h2>
          <p className="text-sm text-muted">
            {single
              ? "Its photo and color are removed for good."
              : "Their photos and colors are removed for good."}
          </p>
          {/* A filter may hide some of them: show what is about to go. */}
          <ul className="mb-2 flex max-h-40 flex-wrap gap-2 overflow-y-auto">
            {itemIds.map((id) => (
              <li key={id} className="size-16">
                <ItemPhoto id={id} alt="" />
              </li>
            ))}
          </ul>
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
              {single ? "Keep it" : "Keep them"}
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
