import type { PaletteBlock } from "@/features/wardrobe/item-view";
import { textColorOn } from "@/lib/color/contrast";

export function PaletteBar({ blocks }: { blocks: PaletteBlock[] }) {
  return (
    <ul className="flex min-h-16 overflow-hidden rounded-[1.25rem] border border-foreground/15">
      {blocks.map((block) => (
        <li
          key={block.name}
          className={`flex min-w-0 items-end px-1.5 py-2 text-xs leading-tight break-words transition-[flex-grow] duration-300 ease-out ${
            block.shown ? "flex-[1.5] font-medium" : "flex-1"
          }`}
          style={{
            backgroundColor: block.hex,
            color: textColorOn(block.hex),
          }}
        >
          <span className="min-w-0">{block.name}</span>
        </li>
      ))}
    </ul>
  );
}
