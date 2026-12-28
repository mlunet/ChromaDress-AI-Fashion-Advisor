import Link from "next/link";
import { ColorLabel } from "@/features/wardrobe/color-label";
import { DeleteItemButton } from "@/features/wardrobe/delete-item-button";
import { ItemPhoto } from "@/features/wardrobe/item-photo";
import { getItems } from "@/features/wardrobe/queries";

export async function WardrobeGrid() {
  const items = await getItems();

  if (items.length === 0) {
    return (
      <p>
        Your wardrobe is empty.{" "}
        <Link href="/analyze" className="underline">
          Add your first item
        </Link>
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((item, index) => (
        <li key={item.id} className="space-y-2">
          <Link href={`/wardrobe/${item.id}`} className="block space-y-2">
            <ItemPhoto
              id={item.id}
              alt={`${item.category} in ${item.colors[0]?.wadaName}`}
              eager={index < 4}
            />

            <p className="text-sm capitalize">{item.category}</p>

            {item.colors.map((color) => (
              <ColorLabel key={color.id} name={color.wadaName} />
            ))}
          </Link>

          <DeleteItemButton itemId={item.id} />
        </li>
      ))}
    </ul>
  );
}
