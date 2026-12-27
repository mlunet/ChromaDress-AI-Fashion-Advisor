import Image from "next/image";
import Link from "next/link";
import { DeleteItemButton } from "@/features/wardrobe/delete-item-button";
import { getItems } from "@/features/wardrobe/queries";
import colors from "@/lib/color/colors.json";

const HEX_BY_NAME = new Map(colors.map((color) => [color.name, color.hex]));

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
          <Image
            src={`/api/images/${item.id}`}
            alt={`${item.category} in ${item.colors[0]?.wadaName}`}
            width={400}
            height={400}
            unoptimized
            loading={index < 4 ? "eager" : "lazy"}
            className="aspect-square w-full rounded-md object-cover"
          />
          <p className="text-sm capitalize">{item.category}</p>
          {item.colors.map((color) => (
            <div key={color.id} className="flex items-center gap-2 text-sm">
              <span
                className="size-4 rounded border"
                style={{ backgroundColor: HEX_BY_NAME.get(color.wadaName) }}
              />
              <span>{color.wadaName}</span>
            </div>
          ))}
          <DeleteItemButton itemId={item.id} />
        </li>
      ))}
    </ul>
  );
}
