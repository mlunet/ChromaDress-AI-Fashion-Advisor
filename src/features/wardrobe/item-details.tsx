import { notFound } from "next/navigation";
import { ItemScreen } from "@/features/wardrobe/item-screen";
import { buildItemView } from "@/features/wardrobe/item-view";
import { getItemWithSuggestions } from "@/features/wardrobe/queries";
import colors from "@/lib/color/colors.json";

export async function ItemDetails({ itemId }: { itemId: string }) {
  const data = await getItemWithSuggestions(itemId);

  if (!data) notFound();

  const view = buildItemView(
    data.item,
    data.suggestions,
    colors,
    data.alsoWorks,
  );

  if (!view) notFound();

  return <ItemScreen key={view.id} view={view} />;
}
