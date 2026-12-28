import Image from "next/image";

type Props = {
  id: string;
  alt: string;
  eager?: boolean;
};

export function ItemPhoto({ id, alt, eager = false }: Props) {
  return (
    <Image
      src={`/api/images/${id}`}
      alt={alt}
      width={400}
      height={400}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      className="aspect-square w-full rounded-[0.875rem] bg-surface object-cover"
    />
  );
}
