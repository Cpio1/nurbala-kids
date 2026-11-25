import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Заголовок раздела с маленькими декоративными акцентами (у каждого раздела — свои). */
export function SectionTitle({
  title,
  lead,
  accent,
  align = "center",
  underline = "#FFD43B",
  className,
}: {
  title: string;
  lead?: string;
  accent?: ReactNode;
  align?: "center" | "left";
  underline?: string;
  className?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className ?? ""}`}>
      <h2 className={`h2 relative inline-flex items-center gap-2 ${center ? "justify-center" : ""}`}>
        {accent && <span className="inline-flex w-[clamp(26px,3vw,38px)] shrink-0">{accent}</span>}
        <span className="relative">
          {title}
          <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-[10px] w-full">
            <path d="M3 9c30-6 60-7 96-3s70 4 98-3" stroke={underline} strokeWidth="6" fill="none" strokeLinecap="round" />
          </svg>
        </span>
      </h2>
      {lead && <p className="lead mt-4">{lead}</p>}
    </Reveal>
  );
}
