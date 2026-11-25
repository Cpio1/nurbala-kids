import type { CSSProperties, ReactNode } from "react";
import { WaveTop } from "../decor/Art";

/** Раздел городка: свой фон, волнистый верхний край, точная якорная позиция (scroll-padding-top у html). */
export function Section({
  id,
  color,
  background,
  wave = 0,
  fit = true,
  className,
  style,
  children,
}: {
  id: string;
  color: string;
  background?: string;
  wave?: 0 | 1 | 2;
  fit?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`section ${fit ? "section-fit" : ""} ${className ?? ""}`}
      style={{ background: background ?? color, ...style }}
    >
      <WaveTop color={color} variant={wave} />
      {children}
    </section>
  );
}
