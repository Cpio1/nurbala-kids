import type { CSSProperties } from "react";

/**
 * Органические формы для фотографий и фигурных элементов.
 * Каждая форма — SVG-путь в координатах 0…100, который растягивается под размер блока
 * и используется как CSS-маска (работает в Chrome, Safari, Firefox; изображение не искажается —
 * фото внутри вписывается через object-fit: cover).
 */

const round = (n: number) => Math.round(n * 10) / 10;

/** Плавный замкнутый контур через точки (Catmull-Rom → Безье). */
function smoothClosed(points: [number, number][]) {
  const n = points.length;
  let d = `M${round(points[0][0])} ${round(points[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += `C${round(c1x)} ${round(c1y)} ${round(c2x)} ${round(c2y)} ${round(p2[0])} ${round(p2[1])}`;
  }
  return `${d}Z`;
}

/** Полярная фигура: r(θ) */
function polar(count: number, r: (a: number) => number) {
  const pts: [number, number][] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 - Math.PI / 2;
    const rr = r(a);
    pts.push([50 + rr * Math.cos(a), 50 + rr * Math.sin(a)]);
  }
  return smoothClosed(pts);
}

/** Прямоугольник с волнистыми краями («рваный лист бумаги», «одеяло для пикника») */
function wavyRect(waves: number, amp: number) {
  const pts: [number, number][] = [];
  const steps = waves * 2;
  const edge = (t: number, k: number) => amp * Math.sin(t * Math.PI * steps + k);
  for (let i = 0; i < steps; i++) pts.push([3 + (94 * i) / steps, 3 + amp + edge(i / steps, 0)]);
  for (let i = 0; i < Math.ceil(steps * 0.6); i++)
    pts.push([97 - amp + edge(i / (steps * 0.6), 1), 3 + (94 * i) / Math.ceil(steps * 0.6)]);
  for (let i = 0; i < steps; i++) pts.push([97 - (94 * i) / steps, 97 - amp + edge(i / steps, 2)]);
  for (let i = 0; i < Math.ceil(steps * 0.6); i++)
    pts.push([3 + amp + edge(i / (steps * 0.6), 3), 97 - (94 * i) / Math.ceil(steps * 0.6)]);
  return smoothClosed(pts);
}

export const SHAPES = {
  /** Асимметричное пятно */
  blob: "M52 2C76 3 97 17 98 44c1 27-15 49-42 54C27 103 3 84 2 56 1 27 24 1 52 2Z",
  blob2: "M44 3C66-1 92 10 97 36c5 25-6 54-33 60C38 102 6 92 3 63-1 36 19 7 44 3Z",
  blob3: "M58 3c22 4 40 22 39 46-1 26-19 46-46 48C24 99 3 82 3 55 3 26 30-2 58 3Z",
  /** Мягкий «пузырь» почти прямоугольной формы — для блоков с текстом (ничего не срезает) */
  soft: "M9 5C31 1 69 2 91 4c5 1 8 5 8 11 1 24 1 46-1 68-1 7-5 11-11 12-26 3-50 3-76 1C5 95 2 91 1 84-1 62 0 38 1 15 2 9 4 6 9 5Z",
  /** Облако */
  cloud:
    "M23 92C10 92 2 83 2 71c0-11 8-19 18-20-1-3-1-5-1-8 0-15 12-27 27-27 6 0 11 2 15 5 4-10 13-17 24-17 14 0 24 12 23 26v4c6 3 10 10 10 17 0 11-8 21-20 21Z",
  /** Капля */
  drop: "M50 2C64 22 97 44 97 66c0 18-19 32-47 32S3 84 3 66C3 44 36 22 50 2Z",
  /** Арка */
  arch: "M3 98V46C3 21 24 2 50 2s47 19 47 44v52Z",
  /** Яйцо / овал */
  egg: "M50 2c27 0 47 26 47 54 0 24-20 42-47 42S3 80 3 56C3 28 23 2 50 2Z",
  /** Лист */
  leaf: "M50 2C74 14 96 34 96 58c0 22-20 40-46 40S4 80 4 58C4 34 26 14 50 2Z",
  /** Цветок (волнистый круг) */
  flower: polar(48, (a) => 44 + 4.5 * Math.cos(a * 8)),
  /** Солнышко (мягкие лучи) */
  sun: polar(72, (a) => 43 + 6.5 * Math.cos(a * 12)),
  /** Звёздочка с круглыми лучами */
  star: polar(60, (a) => 38 + 10 * Math.cos(a * 5)),
  /** Лист бумаги с волнистыми краями */
  paper: wavyRect(6, 1.6),
  /** Одеяло для пикника */
  blanket: wavyRect(9, 1.3),
} as const;

export type ShapeName = keyof typeof SHAPES;

const cache = new Map<ShapeName, string>();
function uri(shape: ShapeName) {
  let value = cache.get(shape);
  if (!value) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path d='${SHAPES[shape]}' fill='black'/></svg>`;
    value = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    cache.set(shape, value);
  }
  return value;
}

/** Inline-стиль маски: блок принимает форму shape. */
export function maskStyle(shape: ShapeName): CSSProperties {
  const m = uri(shape);
  return {
    maskImage: m,
    WebkitMaskImage: m,
    maskSize: "100% 100%",
    WebkitMaskSize: "100% 100%",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
  };
}
