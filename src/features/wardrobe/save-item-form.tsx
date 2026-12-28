"use client";

import { useActionState, useState } from "react";
import { ScreenFooter } from "@/features/analysis/screen-parts";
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
  onSaved: (itemId: string) => void;
};

export function SaveItemForm({
  file,
  detectedHex,
  wadaName,
  onLockChange,
  onSaved,
}: Props) {
  const [category, setCategory] = useState<string | null>(null);

  async function save(
    _previous: SaveState,
    formData: FormData,
  ): Promise<SaveState> {
    try {
      formData.set("image", await resizeImage(file));
      formData.set("detectedHex", detectedHex);
      formData.set("wadaName", wadaName);

      const result = await saveItem(formData);

      if (!result.success) {
        onLockChange(false);
      } else {
        onSaved(result.id);
      }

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
      className="flex flex-1 flex-col"
    >
      <fieldset className="space-y-2 pb-4">
        <legend className="sr-only">Category</legend>
        {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
          <label
            key={value}
            className="relative flex min-h-13 cursor-pointer items-center rounded-full border-2 border-transparent bg-surface px-5 text-[0.9375rem] font-medium has-checked:border-foreground has-checked:font-extrabold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-foreground"
          >
            <input
              type="radio"
              name="category"
              value={value}
              // defaultChecked keeps the choice when React resets the form.
              defaultChecked={category === value}
              onChange={() => setCategory(value)}
              required
              className="sr-only"
            />
            {label}
          </label>
        ))}
      </fieldset>

      <ScreenFooter>
        {state?.error && (
          <p role="alert" className="text-sm">
            {state.error}
          </p>
        )}
        <button
          type="submit"
          disabled={!category || isPending || state?.success}
          className="button-primary"
        >
          {isPending ? "Saving..." : "Save to wardrobe"}
        </button>
      </ScreenFooter>
    </form>
  );
}
