import colors from "@/lib/color/colors.json";

const HEX_BY_NAME = new Map(colors.map((color) => [color.name, color.hex]));

export function ColorLabel({ name }: { name: string }) {
  return (
    <span className="flex items-center gap-2 text-sm">
      <span
        className="size-4 shrink-0 rounded border"
        style={{ backgroundColor: HEX_BY_NAME.get(name) }}
      />
      {name}
    </span>
  );
}
