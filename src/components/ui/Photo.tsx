import type { Photo as PhotoT } from "@/lib/media";
import { asset } from "@/lib/media";

/**
 * Фото, вписанное в фигурную рамку: object-fit: cover сохраняет пропорции (без растягивания),
 * точка фокуса смещена вверх, чтобы не срезать лица детей.
 */
export function Photo({
  photo,
  alt,
  className,
  priority = false,
  focus = "50% 35%",
}: {
  photo: PhotoT;
  alt: string;
  className?: string;
  priority?: boolean;
  focus?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(photo.src)}
      alt={alt}
      width={photo.width}
      height={photo.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`h-full w-full object-cover ${className ?? ""}`}
      style={{ objectPosition: focus }}
    />
  );
}
