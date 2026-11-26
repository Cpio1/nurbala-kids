import type { CSSProperties } from "react";
import type { Photo as PhotoT } from "@/lib/media";
import { Photo } from "./Photo";
import { ShapeFrame } from "./ShapeFrame";
import type { ShapeName } from "./shapes";

/**
 * Реальное фото в фигурной рамке (облако, арка, овал, пятно…), по нажатию — полноэкранный просмотр.
 * Пропорции снимка сохраняются (object-fit: cover внутри рамки, contain в просмотре).
 */
export function ZoomPhoto({
  photo,
  alt,
  label,
  shape,
  frame = "#FFFFFF",
  shadow = "#FFD43B",
  inset = 6,
  offset = [6, 7],
  focus,
  priority,
  onOpen,
  className,
  style,
}: {
  photo: PhotoT;
  alt: string;
  label: string;
  shape: ShapeName;
  frame?: string;
  shadow?: string;
  inset?: number;
  offset?: [number, number];
  focus?: string;
  priority?: boolean;
  onOpen: () => void;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={label}
      className={`group block cursor-zoom-in transition-transform duration-300 hover:-translate-y-1 ${className ?? ""}`}
      style={style}
    >
      <ShapeFrame shape={shape} frame={frame} shadow={shadow} inset={inset} offset={offset} className="h-full w-full">
        <Photo photo={photo} alt={alt} focus={focus} priority={priority} className="transition-transform duration-500 group-hover:scale-[1.04]" />
      </ShapeFrame>
    </button>
  );
}
