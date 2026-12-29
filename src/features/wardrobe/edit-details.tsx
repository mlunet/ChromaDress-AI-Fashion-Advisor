import { notFound } from "next/navigation";
import { EditScreen } from "@/features/wardrobe/edit-screen";
import { buildEditView } from "@/features/wardrobe/edit-view";
import { getItem } from "@/features/wardrobe/queries";
import { COLORS } from "@/lib/color/palette";

export async function EditDetails({ itemId }: { itemId: string }) {
  const item = await getItem(itemId);

  if (!item) notFound();

  const view = buildEditView(item, COLORS);

  if (!view) notFound();

  return <EditScreen key={view.id} view={view} />;
}
