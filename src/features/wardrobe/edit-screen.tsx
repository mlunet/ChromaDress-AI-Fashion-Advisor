"use client";

import { useRouter } from "next/navigation";
import type { WadaColor } from "@/features/analysis/analyze-pixels";
import { HeaderButton, ScreenHeader } from "@/features/analysis/screen-parts";
import type { EditView } from "@/features/wardrobe/edit-view";
import { ItemPhoto } from "@/features/wardrobe/item-photo";

export function EditScreen({ view }: { view: EditView<WadaColor> }) {
  const router = useRouter();

  return (
    <>
      <ScreenHeader
        title="Edit garment"
        action={
          <HeaderButton
            icon="close"
            label="Cancel"
            onClick={() => router.back()}
          />
        }
      />
      <ItemPhoto
        id={view.id}
        alt={view.name || "Garment"}
        className="h-50 rounded-3xl"
        eager
      />
    </>
  );
}
