import { Suspense } from "react";
import { EditDetails } from "@/features/wardrobe/edit-details";

export default function EditItemPage({
  params,
}: PageProps<"/wardrobe/[itemId]/edit">) {
  return (
    <main className="mx-auto w-full max-w-md px-4">
      <Suspense fallback={<output className="sr-only">Loading garment</output>}>
        {params.then(({ itemId }) => (
          <EditDetails itemId={itemId} />
        ))}
      </Suspense>
    </main>
  );
}
