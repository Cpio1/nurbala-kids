import { Leaf, OvalLeaf, type LeafColor } from "./Art";

type Item = { left: string; size: number; dur: number; delay: number; color: LeafColor; oval?: boolean; mobile?: boolean };

/** Медленно падающие листья (CSS-анимация transform — без нагрузки на JS). На телефоне — меньше листьев. */
export function FallingLeaves({ items, fall = "100%" }: { items: Item[]; fall?: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" style={{ ["--fall" as string]: fall }}>
      {items.map((it, i) => (
        <div
          key={i}
          className={`falling-leaf ${it.mobile === false ? "hidden md:block" : ""}`}
          style={{
            left: it.left,
            width: it.size,
            ["--dur" as string]: `${it.dur}s`,
            ["--delay" as string]: `${it.delay}s`,
            ["--spin" as string]: `${i % 2 ? -280 : 320}deg`,
            ["--fall" as string]: fall,
          }}
        >
          <span>{it.oval ? <OvalLeaf color={it.color} /> : <Leaf color={it.color} />}</span>
        </div>
      ))}
    </div>
  );
}
