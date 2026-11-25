/**
 * Мультяшные SVG-иллюстрации осеннего городка «Нұрбала».
 * Единый стиль: плоские цвета, мягкий коричневый контур, округлые формы, румяные щёчки.
 * Все фигурки декоративные (aria-hidden) и масштабируются через className.
 */
import type { CSSProperties } from "react";

export const O = "#6D4C41"; // контур
const SW = 2.4; // толщина контура
const SKIN = "#FFDDBE";
const BLUSH = "#FF9E8A";

type P = { className?: string; style?: CSSProperties };

const svgProps = { "aria-hidden": true, focusable: false } as const;

/* ───────────── Природа ───────────── */

export function Cloud({ className, style, tint = "#FFFFFF" }: P & { tint?: string }) {
  return (
    <svg viewBox="0 0 120 62" className={className} style={style} {...svgProps}>
      <path
        d="M22 58C11 58 4 51 4 42c0-9 7-16 16-16 2-12 12-20 24-20 10 0 18 6 21 14 3-2 7-3 11-3 12 0 21 9 21 20v1c8 1 15 7 15 14 0 4-4 6-9 6Z"
        fill={tint}
      />
      <path d="M12 50c6 5 70 6 100 2-2 4-5 6-9 6H22c-5 0-8-3-10-8Z" fill="#DDEEF6" opacity=".9" />
    </svg>
  );
}

export function Sun({ className, style, face = true }: P & { face?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} {...svgProps}>
      <g className="anim-sun" style={{ transformOrigin: "50px 50px" }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x="46" y="2" width="8" height="16" rx="4" fill="#FFB938" transform={`rotate(${i * 30} 50 50)`} />
        ))}
      </g>
      <circle cx="50" cy="50" r="28" fill="#FFD43B" stroke="#F5A623" strokeWidth="3" />
      <circle cx="41" cy="41" r="7" fill="#FFF3B0" opacity=".8" />
      {face && (
        <>
          <circle cx="41" cy="50" r="3" fill={O} />
          <circle cx="59" cy="50" r="3" fill={O} />
          <path d="M42 59q8 7 16 0" stroke={O} strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="35" cy="58" r="4" fill={BLUSH} opacity=".7" />
          <circle cx="65" cy="58" r="4" fill={BLUSH} opacity=".7" />
        </>
      )}
    </svg>
  );
}

const CROWNS = {
  orange: ["#FF922B", "#FFB766"],
  yellow: ["#FFC933", "#FFE27A"],
  green: ["#8BC34A", "#B5DC80"],
  red: ["#F2703C", "#FF9F6E"],
} as const;

export function Tree({ className, style, crown = "orange", sway = true }: P & { crown?: keyof typeof CROWNS; sway?: boolean }) {
  const [c, h] = CROWNS[crown];
  return (
    <svg viewBox="0 0 80 110" className={className} style={style} {...svgProps}>
      <g className={sway ? "anim-tree" : undefined}>
        <path d="M36 108c1-14 1-30 0-44h8c-1 14-1 30 0 44Z" fill="#8D6E63" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M40 78l-9-8M41 72l8-7" stroke={O} strokeWidth={SW} strokeLinecap="round" />
        <path
          d="M40 6c13 0 22 9 23 19 9 3 14 11 13 20-1 11-10 18-20 18-4 6-10 9-16 9s-13-3-16-9C14 63 5 56 4 45c-1-9 4-17 13-20 1-10 10-19 23-19Z"
          fill={c}
          stroke={O}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        <path d="M24 26c3-8 10-12 18-12" stroke={h} strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="22" cy="44" r="3.2" fill={h} />
        <circle cx="54" cy="36" r="3.6" fill={h} />
        <circle cx="46" cy="54" r="2.8" fill={h} />
      </g>
    </svg>
  );
}

/** Ёлочка-кустик — разнообразие силуэтов городка */
export function Bush({ className, style, color = "#8BC34A" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 80 44" className={className} style={style} {...svgProps}>
      <path
        d="M6 42c-4-8 0-17 9-18 1-9 9-15 18-13 4-7 14-9 21-4 8-2 17 4 17 13 7 2 10 12 5 22Z"
        fill={color}
        stroke={O}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      <circle cx="26" cy="26" r="3" fill="#FF922B" />
      <circle cx="48" cy="20" r="3" fill="#FFD43B" />
      <circle cx="60" cy="32" r="3" fill="#FF922B" />
    </svg>
  );
}

const LEAF_COLORS = { orange: "#FF922B", yellow: "#FFC933", red: "#F2703C", green: "#9CCC65", brown: "#C58B5A" } as const;
export type LeafColor = keyof typeof LEAF_COLORS;

export function Leaf({ className, style, color = "orange" }: P & { color?: LeafColor }) {
  return (
    <svg viewBox="0 0 40 44" className={className} style={style} {...svgProps}>
      <path
        d="M20 2c2 6 6 8 10 6-1 5 1 8 6 9-4 3-4 7-2 11-5-1-9 1-12 6l-1 7h-2l-1-7c-3-5-7-7-12-6 2-4 2-8-2-11 5-1 7-4 6-9 4 2 8 0 10-6Z"
        fill={LEAF_COLORS[color]}
        stroke={O}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M20 12v28M20 22l-6-4M20 22l6-4M20 30l-7-3M20 30l7-3" stroke={O} strokeWidth="1.5" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

export function OvalLeaf({ className, style, color = "yellow" }: P & { color?: LeafColor }) {
  return (
    <svg viewBox="0 0 30 44" className={className} style={style} {...svgProps}>
      <path d="M15 2C26 10 28 26 17 36l-1 6h-2l-1-6C2 26 4 10 15 2Z" fill={LEAF_COLORS[color]} stroke={O} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M15 8v30M15 18l-5-3M15 24l5-3" stroke={O} strokeWidth="1.4" strokeLinecap="round" opacity=".5" />
    </svg>
  );
}

export function Mushroom({ className, style }: P) {
  return (
    <svg viewBox="0 0 50 50" className={className} style={style} {...svgProps}>
      <path d="M19 26c0 8-1 15-2 21h16c-1-6-2-13-2-21Z" fill="#FFF5E1" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M4 27C4 13 14 4 25 4s21 9 21 23c-7 3-35 3-42 0Z" fill="#F2703C" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <circle cx="16" cy="17" r="3.5" fill="#FFF5E1" />
      <circle cx="30" cy="12" r="3" fill="#FFF5E1" />
      <circle cx="36" cy="21" r="2.6" fill="#FFF5E1" />
    </svg>
  );
}

export function Flower({ className, style, petal = "#FF922B" }: P & { petal?: string }) {
  return (
    <svg viewBox="0 0 40 56" className={className} style={style} {...svgProps}>
      <path d="M20 26v28M20 44c-6-6-12-4-14-2 4 4 10 4 14 2Z" stroke="#5E9A28" strokeWidth="2.6" fill="#8BC34A" strokeLinecap="round" />
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="20" cy="11" rx="6.5" ry="9" fill={petal} stroke={O} strokeWidth="1.6" transform={`rotate(${r} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="5.5" fill="#FFD43B" stroke={O} strokeWidth="1.6" />
    </svg>
  );
}

export function Fence({ className, style, posts = 5 }: P & { posts?: number }) {
  const w = posts * 18 + 4;
  return (
    <svg viewBox={`0 0 ${w} 40`} className={className} style={style} {...svgProps}>
      <rect x="0" y="14" width={w} height="6" rx="3" fill="#E9C38F" stroke={O} strokeWidth="1.8" />
      <rect x="0" y="27" width={w} height="6" rx="3" fill="#E9C38F" stroke={O} strokeWidth="1.8" />
      {Array.from({ length: posts }).map((_, i) => (
        <path
          key={i}
          d={`M${6 + i * 18} 39V9l5-6 5 6v30Z`}
          fill="#FFE2B3"
          stroke={O}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

/** Птичка в небе — «вторичное действие» */
export function Bird({ className, style }: P) {
  return (
    <svg viewBox="0 0 30 14" className={className} style={style} {...svgProps}>
      <path d="M2 10q6-8 13 0q6-8 13 0" stroke={O} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ───────────── Домики ───────────── */

export function House({
  className,
  style,
  wall = "#FFE8BF",
  roof = "#FF922B",
  door = "#8BC34A",
  variant = 0,
}: P & { wall?: string; roof?: string; door?: string; variant?: 0 | 1 | 2 }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} {...svgProps}>
      {variant === 0 && <path d="M66 22v-12h10v22Z" fill="#BCAAA4" stroke={O} strokeWidth={SW} strokeLinejoin="round" />}
      {variant === 2 && (
        <>
          <path d="M50 4v-2" stroke={O} strokeWidth={SW} strokeLinecap="round" />
          <path d="M50 3l12 4-12 4Z" fill="#FFD43B" stroke={O} strokeWidth="1.8" strokeLinejoin="round" />
        </>
      )}
      <path d="M17 44c-1 16 0 34 1 52h64c1-18 2-36 1-52Z" fill={wall} stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      {variant === 1 ? (
        <path d="M8 48C14 30 30 12 50 10c20 2 36 20 42 38-2 3-6 3-8 1H16c-2 2-6 2-8-1Z" fill={roof} stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      ) : (
        <path d="M6 48 47 11c2-2 4-2 6 0l41 37c1 3-1 5-4 4H10c-3 1-5-1-4-4Z" fill={roof} stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      )}
      <path d="M26 42c8-8 16-14 24-20" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".45" />
      <circle cx="50" cy="34" r="6" fill="#FFF7D6" stroke={O} strokeWidth="1.8" />
      <path d="M40 96V76c0-6 4-10 10-10s10 4 10 10v20Z" fill={door} stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <circle cx="55" cy="83" r="1.6" fill={O} />
      <rect x="22" y="58" width="13" height="13" rx="4" fill="#FFF7D6" stroke={O} strokeWidth="1.8" />
      <path d="M28.5 58v13M22 64.5h13" stroke={O} strokeWidth="1.4" />
      <rect x="65" y="58" width="13" height="13" rx="4" fill="#FFF7D6" stroke={O} strokeWidth="1.8" />
      <path d="M71.5 58v13M65 64.5h13" stroke={O} strokeWidth="1.4" />
      <path d="M20 74h17M63 74h17" stroke="#FF922B" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Широкая композиция холмов для низа раздела */
export function Hills({ className, style, back = "#C5E1A5", front = "#8BC34A", mid = "#A9D373" }: P & { back?: string; front?: string; mid?: string }) {
  return (
    <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className={className} style={style} {...svgProps}>
      <path d="M0 70C160 20 300 30 460 70s320 40 480 0 330-60 500-10V160H0Z" fill={back} />
      <path d="M0 110c180-50 380-60 560-20s360 40 520 0 260-40 360-20V160H0Z" fill={mid} />
      <path d="M0 132c240-30 470-34 720-10s480 22 720-6V160H0Z" fill={front} />
    </svg>
  );
}

/** Волна-переход между разделами */
export function WaveTop({ color, variant = 0, className }: { color: string; variant?: 0 | 1 | 2; className?: string }) {
  const d = [
    "M0 40V22C120 6 240 2 360 14s240 28 360 20 240-30 360-30 240 18 360 26v10Z",
    "M0 40V14c90 14 180 22 300 14S520 0 640 4s200 26 320 26 220-24 300-26 130 6 180 12v20Z",
    "M0 40V26C80 14 170 6 260 12s160 22 260 20 180-26 280-26 180 24 280 24 200-18 360-20v24Z",
  ][variant];
  return (
    <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className={`wave-top ${className ?? ""}`} {...svgProps}>
      <path d={d} fill={color} />
    </svg>
  );
}

/** Извилистая пунктирная дорожка */
export function Path({ className, style, d, color = "#D7A86E" }: P & { d: string; color?: string }) {
  return (
    <svg viewBox="0 0 400 100" preserveAspectRatio="none" className={className} style={style} {...svgProps}>
      <path d={d} stroke={color} strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* ───────────── Площадка ───────────── */

export function Swing({ className, style }: P) {
  return (
    <svg viewBox="0 0 120 100" className={className} style={style} {...svgProps}>
      <path d="M14 98 34 10M106 98 86 10" stroke="#C58B5A" strokeWidth="6" strokeLinecap="round" />
      <path d="M26 12h68" stroke="#FF922B" strokeWidth="7" strokeLinecap="round" />
      <g className="anim-tree" style={{ transformOrigin: "60px 14px", ["--dur" as string]: "3.2s" }}>
        <path d="M48 14v52M72 14v52" stroke={O} strokeWidth="2" />
        <rect x="42" y="64" width="36" height="7" rx="3.5" fill="#FFD43B" stroke={O} strokeWidth="2" />
      </g>
    </svg>
  );
}

export function Slide({ className, style }: P) {
  return (
    <svg viewBox="0 0 120 100" className={className} style={style} {...svgProps}>
      <path d="M22 98V30M42 98V30" stroke="#C58B5A" strokeWidth="5" strokeLinecap="round" />
      <path d="M22 48h20M22 64h20M22 80h20" stroke="#C58B5A" strokeWidth="4" strokeLinecap="round" />
      <path d="M16 30h32" stroke="#FF922B" strokeWidth="6" strokeLinecap="round" />
      <path d="M44 32c18 6 24 30 40 50 6 8 14 12 26 14" stroke="#8BC34A" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M44 32c18 6 24 30 40 50 6 8 14 12 26 14" stroke="#B5DC80" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Ball({ className, style }: P) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} {...svgProps}>
      <circle cx="20" cy="20" r="17" fill="#FFD43B" stroke={O} strokeWidth={SW} />
      <path d="M4 18c10 4 22 4 32 0M20 3c-6 10-6 24 0 34" stroke="#FF922B" strokeWidth="4" fill="none" />
    </svg>
  );
}

/* ───────────── Персонаж ───────────── */

/** Ручка / ножка с контуром — видна на любом фоне */
function Limb({ d, w }: { d: string; w: number }) {
  return (
    <>
      <path d={d} stroke={O} strokeWidth={w + 3.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={SKIN} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  );
}

function Head({ cx, cy, r = 13, hair = "#6D4C41", bow }: { cx: number; cy: number; r?: number; hair?: string; bow?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={SKIN} stroke={O} strokeWidth={SW} />
      <path
        d={`M${cx - r - 0.5} ${cy + 1}A${r} ${r} 0 0 1 ${cx + r + 0.5} ${cy + 1}Q${cx + r * 0.45} ${cy - r * 0.6} ${cx - r * 0.1} ${cy - r * 0.38}Q${cx - r * 0.6} ${cy - r * 0.2} ${cx - r - 0.5} ${cy + 1}Z`}
        fill={hair}
        stroke={O}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {bow && (
        <g>
          <circle cx={cx + r * 0.75} cy={cy - r * 0.8} r={r * 0.32} fill={bow} stroke={O} strokeWidth="1.6" />
          <circle cx={cx + r * 1.15} cy={cy - r * 0.45} r={r * 0.28} fill={bow} stroke={O} strokeWidth="1.6" />
        </g>
      )}
      <circle cx={cx - r * 0.36} cy={cy + r * 0.12} r="1.8" fill={O} />
      <circle cx={cx + r * 0.36} cy={cy + r * 0.12} r="1.8" fill={O} />
      <path d={`M${cx - r * 0.3} ${cy + r * 0.45}q${r * 0.3} ${r * 0.32} ${r * 0.6} 0`} stroke={O} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <circle cx={cx - r * 0.62} cy={cy + r * 0.42} r="2.4" fill={BLUSH} opacity=".75" />
      <circle cx={cx + r * 0.62} cy={cy + r * 0.42} r="2.4" fill={BLUSH} opacity=".75" />
    </g>
  );
}

/** Ребёнок с листиком в руке — для героев разделов */
export function Kid({ className, style, shirt = "#FF922B", hair = "#6D4C41", bow }: P & { shirt?: string; hair?: string; bow?: string }) {
  return (
    <svg viewBox="0 0 60 100" className={className} style={style} {...svgProps}>
      <Limb d="M24 74v20M36 74v20" w={6} />
      <path d="M20 96h9M31 96h9" stroke={O} strokeWidth="5" strokeLinecap="round" />
      <path d="M18 48c2-6 6-9 12-9s10 3 12 9l3 28H15Z" fill={shirt} stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <Limb d="M18 52 8 64M42 52l10-14" w={6} />
      <g transform="translate(46 22) rotate(18)">
        <path d="M6 0c3 4 3 10 0 14-3-4-3-10 0-14Z" fill="#FFC933" stroke={O} strokeWidth="1.4" />
      </g>
      <Head cx={30} cy={26} r={13} hair={hair} bow={bow} />
    </svg>
  );
}

/* ───────────── Иллюстрации кружков (viewBox 0 0 120 120) ───────────── */

function Gymnastics() {
  return (
    <>
      <path d="M22 30c10-16 28-14 30-2" stroke="#FF6FA0" strokeWidth="4" fill="none" strokeLinecap="round" />
      <Limb d="M52 80 38 106M68 80l14 26" w={7} />
      <path d="M33 108h9M78 108h9" stroke={O} strokeWidth="5" strokeLinecap="round" />
      <path d="M49 56c3-4 7-5 11-5s8 1 11 5l3 26H46Z" fill="#FF922B" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <Limb d="M50 58 32 36M70 58l18-22" w={7} />
      <Head cx={60} cy={38} r={13} />
      <path d="M96 24l2 5 5 1-4 3 1 5-4-3-5 2 2-5-3-4h5Z" fill="#FFD43B" stroke={O} strokeWidth="1.4" />
      <path d="M16 60l1.5 3.5 3.5.5-2.7 2.3.8 3.7-3.1-2-3.3 1.6 1-3.5-2.5-2.6 3.6-.2Z" fill="#8BC34A" stroke={O} strokeWidth="1.2" />
    </>
  );
}

function Dance() {
  return (
    <>
      <Limb d="M56 84 48 106M64 84l12 20" w={7} />
      <path d="M43 108h9M74 106l8 2" stroke={O} strokeWidth="5" strokeLinecap="round" />
      <path d="M52 54c2-3 5-4 8-4s6 1 8 4l2 14H50Z" fill="#FF6FA0" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path
        d="M34 86c4-6 8-14 16-18h20c8 4 12 12 16 18-5 3-9 0-11 0-3 4-8 4-11 0-3 4-8 4-11 0-3 4-8 4-11 0-2 0-6 3-8 0Z"
        fill="#FFD43B"
        stroke={O}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      <Limb d="M52 58C42 48 40 36 46 26M68 58l20 2" w={7} />
      <Head cx={60} cy={38} r={13} hair="#8D5A3B" bow="#FF922B" />
      <g fill={O}>
        <path d="M94 26v14a4 4 0 1 1-2-3.5V22l10-3v4Z" />
        <path d="M18 50v10a3.4 3.4 0 1 1-2-3V48l8-2v3Z" />
      </g>
    </>
  );
}

function Aikido() {
  return (
    <>
      <path d="M52 84 38 106M68 84l14 22" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      <path d="M52 84 38 106M68 84l14 22" stroke={O} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity=".35" />
      <Limb d="M33 108h9M78 108h9" w={5} />
      <path d="M46 56c3-4 8-6 14-6s11 2 14 6l2 30H44Z" fill="#FFFFFF" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M52 52 60 70 68 52" stroke={O} strokeWidth="2" fill="none" strokeLinejoin="round" />
      <path d="M44 74h32" stroke="#FF922B" strokeWidth="6" />
      <path d="M58 76l-6 10M62 76l6 10" stroke="#FF922B" strokeWidth="4" strokeLinecap="round" />
      <path d="M48 60 26 66M72 60l18-16" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      <path d="M48 60 26 66M72 60l18-16" stroke={O} strokeWidth="1.4" strokeLinecap="round" opacity=".35" />
      <circle cx="23" cy="67" r="5" fill={SKIN} stroke={O} strokeWidth="1.8" />
      <circle cx="92" cy="42" r="5" fill={SKIN} stroke={O} strokeWidth="1.8" />
      <Head cx={60} cy={36} r={13} />
      <path d="M47 30h26" stroke="#F2703C" strokeWidth="4" strokeLinecap="round" />
      <path d="M73 30l8-4M73 31l7 4" stroke="#F2703C" strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Music() {
  return (
    <>
      <ellipse cx="50" cy="96" rx="30" ry="9" fill="#F2703C" stroke={O} strokeWidth={SW} />
      <path d="M20 66v30c0 5 13 9 30 9s30-4 30-9V66" fill="#F2703C" stroke={O} strokeWidth={SW} />
      <path d="M20 70l10 30 10-34 10 38 10-38 10 34 10-30" stroke="#FFD43B" strokeWidth="3" fill="none" strokeLinejoin="round" />
      <ellipse cx="50" cy="66" rx="30" ry="9" fill="#FFF5E1" stroke={O} strokeWidth={SW} />
      <path d="M36 60 24 40M66 60l14-22" stroke="#C58B5A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="23" cy="38" r="4.5" fill="#FFD43B" stroke={O} strokeWidth="1.6" />
      <circle cx="81" cy="36" r="4.5" fill="#FFD43B" stroke={O} strokeWidth="1.6" />
      <g fill="#8BC34A" stroke={O} strokeWidth="1.4">
        <path d="M92 52V30l14-4v20a5 5 0 1 1-3-4.5V33l-8 2v17a5 5 0 1 1-3-4.5Z" />
      </g>
      <g fill="#FF922B" stroke={O} strokeWidth="1.4">
        <path d="M44 34V16l3-1c0 6 8 6 8 13-2-3-4-4-8-4v12a5 5 0 1 1-3-4.5Z" />
      </g>
    </>
  );
}

function Speech() {
  return (
    <>
      <path d="M12 30c0-10 8-18 20-18h26c12 0 20 8 20 18s-8 18-20 18H40l-14 12 2-12c-10-1-16-8-16-18Z" fill="#FFD43B" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <text x="45" y="38" textAnchor="middle" fontSize="22" fontWeight="900" fill={O} style={{ fontFamily: "var(--font-nunito), sans-serif" }}>
        Ә Қ
      </text>
      <path d="M44 72c0-9 7-16 18-16h28c11 0 18 7 18 16s-7 16-18 16h-4l2 12-14-12H62c-11 0-18-7-18-16Z" fill="#8BC34A" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <text x="76" y="80" textAnchor="middle" fontSize="20" fontWeight="900" fill="#fff" style={{ fontFamily: "var(--font-nunito), sans-serif" }}>
        А Б
      </text>
      <circle cx="22" cy="92" r="10" fill={SKIN} stroke={O} strokeWidth={SW} />
      <ellipse cx="22" cy="95" rx="4" ry="3" fill="#F2703C" />
      <path d="M33 84c4 2 6 6 6 10M36 78c6 3 9 9 9 16" stroke="#FF922B" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </>
  );
}

function Psychology() {
  return (
    <>
      <Limb d="M40 84 36 106M48 84l2 22M72 84l-2 22M80 84l4 22" w={6} />
      <path d="M31 70c1-8 6-12 13-12s12 4 13 12l2 16H29Z" fill="#8BC34A" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M63 70c1-8 6-12 13-12s12 4 13 12l2 16H61Z" fill="#FF922B" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <Limb d="M55 72q5 6 10 0" w={6} />
      <Head cx={44} cy={46} r={12} />
      <Head cx={76} cy={46} r={12} hair="#8D5A3B" bow="#FFD43B" />
      <path d="M60 30c-4-6-14-4-12 4 1 5 12 12 12 12s11-7 12-12c2-8-8-10-12-4Z" fill="#FF6F6F" stroke={O} strokeWidth="1.8" strokeLinejoin="round" transform="translate(0 -18)" />
    </>
  );
}

function Chess() {
  return (
    <>
      <path d="M8 100 22 84h76l14 16Z" fill="#FFE8BF" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M22 100l5-16h12l-4 16ZM49 100l2-16h12l-1 16ZM76 100l-2-16h12l6 16Z" fill="#C58B5A" opacity=".75" />
      {/* король */}
      <path d="M38 88c0-14 2-26 6-34h16c4 8 6 20 6 34Z" fill="#FFFFFF" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <ellipse cx="52" cy="54" rx="13" ry="5" fill="#FFFFFF" stroke={O} strokeWidth={SW} />
      <circle cx="52" cy="42" r="10" fill="#FFFFFF" stroke={O} strokeWidth={SW} />
      <path d="M52 22v12M46 27h12" stroke="#FF922B" strokeWidth="4" strokeLinecap="round" />
      <circle cx="48.5" cy="43" r="1.6" fill={O} />
      <circle cx="55.5" cy="43" r="1.6" fill={O} />
      <path d="M49 47q3 2 6 0" stroke={O} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* пешка */}
      <path d="M72 90c0-8 2-14 5-18h10c3 4 5 10 5 18Z" fill={O} />
      <circle cx="82" cy="64" r="9" fill={O} />
      <circle cx="79" cy="64" r="1.5" fill="#fff" />
      <circle cx="85" cy="64" r="1.5" fill="#fff" />
      <path d="M79.5 68q2.5 2 5 0" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <ellipse cx="82" cy="73" rx="9" ry="3.5" fill={O} />
      <path d="M100 28l2 5 5 1-4 3 1 5-4-3-5 2 2-5-3-4h5Z" fill="#FFD43B" stroke={O} strokeWidth="1.4" />
    </>
  );
}

function Archery() {
  return (
    <>
      <path d="M80 104 74 74M80 104l6-30" stroke="#C58B5A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="80" cy="52" r="28" fill="#FFFFFF" stroke={O} strokeWidth={SW} />
      <circle cx="80" cy="52" r="21" fill="#F2703C" />
      <circle cx="80" cy="52" r="14" fill="#FFFFFF" />
      <circle cx="80" cy="52" r="7" fill="#FFD43B" stroke={O} strokeWidth="1.6" />
      <path d="M30 54 78 52" stroke={O} strokeWidth="3" strokeLinecap="round" />
      <path d="M30 54l-6-6M30 54l-6 6M34 54l-6-6M34 54l-6 6" stroke="#8BC34A" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 16c22 10 22 66 0 82" stroke="#8D6E63" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M20 16c22 10 22 66 0 82" stroke="#C58B5A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M20 16v82" stroke={O} strokeWidth="1.4" strokeDasharray="0" />
      <path d="M100 18l1.6 4 4 .6-3 2.6.8 4-3.4-2.2-3.6 1.8 1-4-2.8-2.8 4-.2Z" fill="#FFD43B" stroke={O} strokeWidth="1.2" />
    </>
  );
}

const CLUB_ART = [Gymnastics, Dance, Aikido, Music, Speech, Psychology, Chess, Archery];

export function ClubArt({ index, className }: { index: number; className?: string }) {
  const Art = CLUB_ART[index];
  return (
    <svg viewBox="0 0 120 120" className={className} {...svgProps}>
      <Art />
    </svg>
  );
}

/* ───────────── Пикник ───────────── */

export function Apple({ className, style, color = "#F2703C" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 44 46" className={className} style={style} {...svgProps}>
      <path d="M22 14c-6-4-18-3-18 11 0 12 8 19 13 19 2 0 3-1 5-1s3 1 5 1c5 0 13-7 13-19 0-14-12-15-18-11Z" fill={color} stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M22 14c0-5 1-8 4-11" stroke={O} strokeWidth={SW} strokeLinecap="round" />
      <path d="M25 8c4-4 10-4 12-2-3 4-8 5-12 2Z" fill="#8BC34A" stroke={O} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M11 22c1-3 3-5 6-5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}

export function Pear({ className, style }: P) {
  return (
    <svg viewBox="0 0 40 52" className={className} style={style} {...svgProps}>
      <path d="M20 10c-5 0-7 5-7 10 0 4-9 8-9 18 0 8 7 12 16 12s16-4 16-12c0-10-9-14-9-18 0-5-2-10-7-10Z" fill="#C5DC53" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M20 10c0-4 1-6 3-8" stroke={O} strokeWidth={SW} strokeLinecap="round" />
      <path d="M22 6c4-3 9-2 10 0-3 3-7 3-10 0Z" fill="#8BC34A" stroke={O} strokeWidth="1.5" />
      <path d="M10 34c0-3 2-6 4-7" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}

export function Carrot({ className, style }: P) {
  return (
    <svg viewBox="0 0 50 50" className={className} style={style} {...svgProps}>
      <path d="M36 12 8 44c-2 2 0 4 2 3l30-26c3-3 2-8-4-9Z" fill="#FF922B" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M22 30l4 3M16 37l3 3M28 22l4 3" stroke={O} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M37 12c0-6 3-9 7-10-1 4-2 7-5 9 4-2 8-1 9 1-3 2-7 3-10 1" fill="#8BC34A" stroke={O} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function Grapes({ className, style }: P) {
  return (
    <svg viewBox="0 0 40 50" className={className} style={style} {...svgProps}>
      <path d="M20 10c0-4 2-7 6-8" stroke={O} strokeWidth={SW} strokeLinecap="round" />
      {[
        [14, 16],
        [26, 16],
        [20, 24],
        [10, 26],
        [30, 26],
        [16, 34],
        [26, 34],
        [21, 43],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6.5" fill="#B36BD6" stroke={O} strokeWidth="1.6" />
      ))}
      <path d="M24 8c4-3 9-2 10 1-4 2-7 2-10-1Z" fill="#8BC34A" stroke={O} strokeWidth="1.4" />
    </svg>
  );
}

export function Cup({ className, style }: P) {
  return (
    <svg viewBox="0 0 50 46" className={className} style={style} {...svgProps}>
      <path d="M8 14h28v16c0 8-6 13-14 13S8 38 8 30Z" fill="#FFFFFF" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M36 18h4c4 0 6 3 6 6s-2 6-6 6h-5" stroke={O} strokeWidth={SW} fill="none" />
      <path d="M12 26c3 2 7 2 10 0s7-2 10 0" stroke="#FF922B" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M16 10c-2-3 2-5 0-8M24 10c-2-3 2-5 0-8" stroke="#BCAAA4" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Basket({ className, style }: P) {
  return (
    <svg viewBox="0 0 160 120" className={className} style={style} {...svgProps}>
      <path d="M30 56C30 20 130 20 130 56" stroke="#A1734F" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M30 56C30 20 130 20 130 56" stroke="#D7A86E" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* фрукты в корзинке */}
      <circle cx="58" cy="58" r="16" fill="#F2703C" stroke={O} strokeWidth={SW} />
      <circle cx="86" cy="52" r="17" fill="#C5DC53" stroke={O} strokeWidth={SW} />
      <circle cx="110" cy="60" r="14" fill="#FFC933" stroke={O} strokeWidth={SW} />
      <path d="M86 36c0-4 1-6 4-8M58 42c0-3 1-5 3-6" stroke={O} strokeWidth={SW} strokeLinecap="round" />
      <path d="M90 30c4-3 9-2 10 0-3 3-7 3-10 0Z" fill="#8BC34A" stroke={O} strokeWidth="1.5" />
      <path d="M40 54c-4-6-2-12 4-14 0 6-1 10-4 14Z" fill="#8BC34A" stroke={O} strokeWidth="1.5" />
      <path d="M14 64h132l-12 46c-1 5-5 8-10 8H36c-5 0-9-3-10-8Z" fill="#D7A86E" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M20 80h120M24 96h112" stroke="#A1734F" strokeWidth="3" />
      <path d="M44 64v52M68 64v54M92 64v54M116 64v52" stroke="#A1734F" strokeWidth="2.4" opacity=".7" />
      <path d="M10 64c0-5 4-8 9-8h122c5 0 9 3 9 8s-4 8-9 8H19c-5 0-9-3-9-8Z" fill="#E9C38F" stroke={O} strokeWidth={SW} />
    </svg>
  );
}

/* ───────────── Библиотека ───────────── */

export function Books({ className, style }: P) {
  return (
    <svg viewBox="0 0 120 100" className={className} style={style} {...svgProps}>
      <path d="M6 96h108" stroke={O} strokeWidth="3" strokeLinecap="round" />
      <rect x="12" y="34" width="18" height="60" rx="4" fill="#FF922B" stroke={O} strokeWidth={SW} />
      <path d="M12 46h18M12 82h18" stroke="#FFD43B" strokeWidth="3" />
      <rect x="32" y="22" width="16" height="72" rx="4" fill="#8BC34A" stroke={O} strokeWidth={SW} />
      <circle cx="40" cy="44" r="4" fill="#FFF5E1" />
      <rect x="50" y="40" width="20" height="54" rx="4" fill="#FFD43B" stroke={O} strokeWidth={SW} />
      <path d="M50 52h20M50 80h20" stroke="#F2703C" strokeWidth="3" />
      <path d="M74 38 86 34l18 56-12 4Z" fill="#79B9D9" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M80 48l10-3" stroke="#FFF5E1" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Pencil({ className, style, color = "#FFD43B" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 24 90" className={className} style={style} {...svgProps}>
      <path d="M4 14h16v58l-8 16-8-16Z" fill={color} stroke={O} strokeWidth="2" strokeLinejoin="round" />
      <path d="M4 72h16l-8 16Z" fill="#FFE2B3" stroke={O} strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 82h4l-2 6Z" fill={O} />
      <path d="M4 14V8c0-3 3-6 8-6s8 3 8 6v6Z" fill="#FF8FA3" stroke={O} strokeWidth="2" />
      <path d="M12 16v54" stroke="#fff" strokeWidth="1.6" opacity=".5" />
    </svg>
  );
}

export function Folder({ className, style }: P) {
  return (
    <svg viewBox="0 0 100 80" className={className} style={style} {...svgProps}>
      <path d="M6 16c0-5 3-8 8-8h22l8 8h42c5 0 8 3 8 8v44c0 5-3 8-8 8H14c-5 0-8-3-8-8Z" fill="#FFB766" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M20 22h60v26H20Z" fill="#FFFFFF" stroke={O} strokeWidth="1.8" transform="rotate(-4 50 35)" />
      <path d="M28 30h40M28 38h30" stroke="#BCAAA4" strokeWidth="2.4" strokeLinecap="round" transform="rotate(-4 50 35)" />
      <path d="M4 34c0-4 3-6 7-6h78c4 0 7 2 7 6l-4 34c-1 5-4 8-8 8H15c-4 0-7-3-8-8Z" fill="#FF922B" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M40 50h20" stroke="#FFF5E1" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Paper({ className, style }: P) {
  return (
    <svg viewBox="0 0 60 76" className={className} style={style} {...svgProps}>
      <path d="M6 6h34l14 14v50H6Z" fill="#FFFFFF" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M40 6v14h14" fill="#FFE8BF" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M14 32h32M14 42h32M14 52h22" stroke="#C5E1A5" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 22h18" stroke="#FF922B" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* ───────────── Значки ───────────── */

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...svgProps}>
      <path
        fill="currentColor"
        d="M16.03 3C9.4 3 4.02 8.37 4.02 15c0 2.12.55 4.18 1.6 6L4 28l7.17-1.88A12 12 0 0 0 16.03 27C22.66 27 28 21.63 28 15S22.66 3 16.03 3Zm0 21.8c-1.8 0-3.56-.48-5.1-1.4l-.37-.22-4.25 1.12 1.13-4.14-.24-.38A9.78 9.78 0 0 1 6.2 15c0-5.42 4.41-9.83 9.84-9.83A9.83 9.83 0 0 1 25.85 15c0 5.42-4.4 9.8-9.82 9.8Zm5.39-7.35c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.27.5 1.7.63.71.23 1.36.2 1.88.12.57-.08 1.76-.72 2-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34Z"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...svgProps}>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...svgProps}>
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1Z" />
    </svg>
  );
}

export function PinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...svgProps}>
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

export function ClockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" {...svgProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function Arrow({ className, dir = "right" }: { className?: string; dir?: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...svgProps}>
      {dir === "right" ? <path d="M9 5l7 7-7 7" /> : <path d="M15 5l-7 7 7 7" />}
    </svg>
  );
}
