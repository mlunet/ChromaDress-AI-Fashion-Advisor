"use client";

import { useActionState } from "react";
import { saveItem } from "@/features/wardrobe/actions";
import type { itemCategoryEnum } from "@/lib/db/schema";
import { resizeImage } from "@/lib/image/resize";

type Category = (typeof itemCategoryEnum.enumValues)[number];
type SaveState = Awaited<ReturnType<typeof saveItem>> | null;

const CATEGORY_LABELS: Record<Category, string> = {
  top: "Top",
  bottom: "Bottom",
  dress: "Dress",
  outerwear: "Outerwear",
  shoes: "Shoes",
};

type Props = {
  file: File;
  detectedHex: string;
  wadaName: string;
  onLockChange: (locked: boolean) => void;
};

export function SaveItemForm({
  file,
  detectedHex,
  wadaName,
  onLockChange,
}: Props) {
  async function save(
    _previous: SaveState,
    formData: FormData,
  ): Promise<SaveState> {
    try {
      formData.set("image", await resizeImage(file));
      formData.set("detectedHex", detectedHex);
      formData.set("wadaName", wadaName);

      const result = await saveItem(formData);
      if (!result.success) onLockChange(false);

      return result;
    } catch (error) {
      console.error(error);
      onLockChange(false);
      return { success: false, error: "Unable to save item" };
    }
  }

  const [state, formAction, isPending] = useActionState(save, null);

  return (
    <form
      action={formAction}
      onSubmit={() => onLockChange(true)}
      className="flex max-w-sm flex-col gap-3"
    >
      <label className="flex flex-col gap-1 text-sm">
        Category
        <select
          name="category"
          required
          defaultValue=""
          className="rounded-md border border-neutral-400 bg-transparent px-3 py-2"
        >
          <option value="" disabled>
            Choose a category
          </option>
          {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        disabled={isPending || state?.success}
        className="rounded-md bg-neutral-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900"
      >
        {isPending ? "Saving..." : "Save to wardrobe"}
      </button>

      {state?.success && <output>Item saved</output>}
      {state?.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
