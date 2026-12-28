import Image from "next/image";

type Props = {
  id: string;
  alt: string;
  eager?: boolean;
  className?: string;
};

export function ItemPhoto({
  id,
  alt,
  eager = false,
  className = "aspect-square rounded-[0.875rem]",
}: Props) {
  return (
    <Image
      src={`/api/images/${id}`}
      alt={alt}
      width={400}
      height={400}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      className={`w-full photo-placeholder object-cover ${className}`}
    />
  );
}
