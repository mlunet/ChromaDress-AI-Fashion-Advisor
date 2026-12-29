"use client";

import { unstable_rethrow, useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";
import type { WadaColor } from "@/features/analysis/analyze-pixels";
import { ColorPicker } from "@/features/analysis/color-picker";
import {
  HeaderButton,
  ScreenFooter,
  ScreenHeader,
} from "@/features/analysis/screen-parts";
import { updateItem } from "@/features/wardrobe/actions";
import type { EditView } from "@/features/wardrobe/edit-view";
import { ItemPhoto } from "@/features/wardrobe/item-photo";
import { NameField } from "@/features/wardrobe/name-field";
import { CATEGORY_LABELS } from "@/features/wardrobe/save-item-form";
import { SelectedPalette } from "@/features/wardrobe/selected-palette";

type Props = { view: EditView<WadaColor> };

export function EditScreen({ view }: Props) {
  const { bfcacheId } = useRouter();

  return <EditForm key={bfcacheId} view={view} />;
}

function EditForm({ view }: Props) {
  const router = useRouter();
  const categoryName = useId();

  const [name, setName] = useState(view.name);
  const [category, setCategory] = useState(view.category);
  const [color, setColor] = useState(view.color);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSave() {
    setError(null);

    startTransition(async () => {
      try {
        const formData = new FormData();
        formData.set("name", name);
        formData.set("category", category);
        formData.set("wadaName", color.name);

        const result = await updateItem(view.id, formData);

        if (!result.success) {
          setError(result.error);
          return;
        }

        router.back();
      } catch (caught) {
        unstable_rethrow(caught);
        setError("Unable to save changes. Please try again.");
      }
    });
  }

  return (
    <div className="flex min-h-[calc(100dvh-var(--bottom-bar-height))] flex-col">
      <ScreenHeader
        title="Edit garment"
        action={
          <HeaderButton
            icon="close"
            label="Cancel"
            onClick={() => router.back()}
            disabled={isPending}
          />
        }
      />

      <div className="space-y-3 pb-4">
        <ItemPhoto
          id={view.id}
          alt={view.name || "Garment"}
          className="h-50 rounded-3xl"
          eager
        />

        <NameField value={name} onChange={setName} />

        <ColorPicker
          dominantHex={view.detectedHex}
          selected={color}
          onSelect={setColor}
        />

        <SelectedPalette selected={color} />

        <fieldset className="pt-1">
          <legend className="mb-2 text-[1.1875rem] font-extrabold">
            Category
          </legend>
          <div className="flex flex-wrap gap-2">
            {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
              <label
                key={value}
                className="relative flex min-h-11 cursor-pointer items-center rounded-full border-2 border-transparent bg-surface px-4 text-[0.9375rem] font-medium has-checked:border-foreground has-checked:font-extrabold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-foreground"
              >
                <input
                  type="radio"
                  name={categoryName}
                  value={value}
                  checked={category === value}
                  onChange={() => setCategory(value as typeof category)}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <ScreenFooter>
        {error && (
          <p role="alert" className="flex items-center gap-2 text-sm">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-5 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 8v5M12 16.5v.01M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0" />
            </svg>
            {error}
          </p>
        )}
        <button
          type="button"
          onClick={handleSave}
          disabled={isPending}
          className="button-primary"
        >
          {isPending ? "Saving..." : "Save"}
        </button>
      </ScreenFooter>
    </div>
  );
}
