import type { CSSProperties, ReactNode } from "react";
import { maskStyle, type ShapeName } from "./shapes";

/**
 * Фигурная «наклейка»: цветная подложка-тень, цветная рамка и содержимое той же формы.
 * Содержимое (фото / видео / иллюстрация) масштабируется object-fit: cover — без искажения пропорций.
 */
export function ShapeFrame({
  shape,
  frame = "#FFFFFF",
  shadow = "#FFD43B",
  inset = 7,
  offset = [8, 9],
  className,
  style,
  children,
}: {
  shape: ShapeName;
  frame?: string;
  shadow?: string;
  inset?: number;
  offset?: [number, number];
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div className={`relative ${className ?? ""}`} style={style}>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ ...maskStyle(shape), background: shadow, transform: `translate(${offset[0]}px, ${offset[1]}px)` }}
      />
      <div aria-hidden className="absolute inset-0" style={{ ...maskStyle(shape), background: frame }} />
      <div className="absolute" style={{ ...maskStyle(shape), inset }}>
        {children}
      </div>
    </div>
  );
}

/** Фигурный фон без рамки (для подписей, значков и т. п.) */
export function Shape({
  shape,
  color,
  className,
  style,
}: {
  shape: ShapeName;
  color: string;
  className?: string;
  style?: CSSProperties;
}) {
  return <div aria-hidden className={`absolute ${className ?? ""}`} style={{ ...maskStyle(shape), background: color, ...style }} />;
}
