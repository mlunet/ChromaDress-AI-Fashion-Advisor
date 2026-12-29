"use client";

import { useActionState } from "react";
import { ScreenFooter } from "@/features/analysis/screen-parts";
import { saveItem } from "@/features/wardrobe/actions";
import { NameField } from "@/features/wardrobe/name-field";
import type { itemCategoryEnum } from "@/lib/db/schema";
import { resizeImage } from "@/lib/image/resize";

type Category = (typeof itemCategoryEnum.enumValues)[number];
type SaveState = Awaited<ReturnType<typeof saveItem>> | null;

export const CATEGORY_LABELS: Record<Category, string> = {
  top: "Top",
  bottom: "Bottom",
  dress: "Dress",
  outerwear: "Outerwear",
  shoes: "Shoes",
};

type Props = {
  file: File;
  detectedHex: string;
  colorName: string;
  category: string | null;
  onCategoryChange: (category: string | null) => void;
  name: string;
  onNameChange: (name: string) => void;
  onLockChange: (locked: boolean) => void;
  onSaved: (itemId: string) => void;
};

export function SaveItemForm({
  file,
  detectedHex,
  colorName,
  category,
  onCategoryChange,
  name,
  onNameChange,
  onLockChange,
  onSaved,
}: Props) {
  async function save(
    _previous: SaveState,
    formData: FormData,
  ): Promise<SaveState> {
    try {
      formData.set("image", await resizeImage(file));
      formData.set("detectedHex", detectedHex);
      formData.set("colorName", colorName);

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
              defaultChecked={category === value}
              onChange={() => onCategoryChange(value)}
              required
              className="sr-only"
            />
            {label}
          </label>
        ))}
      </fieldset>

      <div className="pb-4">
        <NameField value={name} onChange={onNameChange} />
      </div>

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
