"use client";

import { useState, useTransition } from "react";
import { deleteItem } from "@/features/wardrobe/actions";

export function DeleteItemButton({ itemId }: { itemId: string }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleClick() {
    if (!window.confirm("Delete this item?")) return;

    startTransition(async () => {
      try {
        const result = await deleteItem(itemId);
        setError(result.error ?? null);
      } catch {
        setError("Unable to delete item");
      }
    });
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className="text-sm underline disabled:opacity-50"
      >
        {isPending ? "Deleting..." : "Delete"}
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
