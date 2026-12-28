import Link from "next/link";
import { notFound } from "next/navigation";
import { ColorLabel } from "@/features/wardrobe/color-label";
import { ItemPhoto } from "@/features/wardrobe/item-photo";
import { getItemWithSuggestions } from "@/features/wardrobe/queries";
import { itemCategoryEnum } from "@/lib/db/schema";

export async function ItemDetails({ itemId }: { itemId: string }) {
  const data = await getItemWithSuggestions(itemId);

  if (!data) notFound();

  const { item, suggestions } = data;

  const groups = itemCategoryEnum.enumValues
    .map((category) => ({
      category,
      entries: suggestions.filter((entry) => entry.item.category === category),
    }))
    .filter((group) => group.entries.length > 0);

  return (
    <div className="space-y-8">
      <section className="max-w-xs space-y-2">
        <ItemPhoto id={item.id} alt={item.category} eager />
        <h1 className="text-xl font-semibold capitalize">{item.category}</h1>
        {item.colors.map((color) => (
          <ColorLabel key={color.id} name={color.wadaName} />
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Goes well with</h2>

        {groups.length === 0 && <p>Nothing in your wardrobe matches yet.</p>}

        {groups.map((group) => (
          <div key={group.category} className="space-y-2">
            <h3 className="font-medium capitalize">{group.category}</h3>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {group.entries.map(({ item: match, distance, palettePair }) => (
                <li key={match.id}>
                  <Link
                    href={`/wardrobe/${match.id}`}
                    className="block space-y-2"
                  >
                    <ItemPhoto
                      id={match.id}
                      alt={`${match.category} in ${palettePair[1]}`}
                    />
                    <ColorLabel name={palettePair[0]} />
                    <ColorLabel name={palettePair[1]} />
                    <p className="text-sm opacity-70">
                      {distance === 0
                        ? "Wada palette"
                        : "Close to a Wada palette"}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
