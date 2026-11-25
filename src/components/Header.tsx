"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { SECTIONS, type Lang, type SectionId } from "@/lib/site";
import { asset, logo } from "@/lib/media";
import { onAnchorClick } from "@/lib/scroll";
import { Leaf, Sun } from "./decor/Art";
import { Shape } from "./ui/ShapeFrame";

const NAV_COLORS: Record<SectionId, string> = {
  about: "#8BC34A",
  groups: "#FF922B",
  food: "#FFD43B",
  clubs: "#FF922B",
  gallery: "#8BC34A",
  documents: "#FFD43B",
  contacts: "#FF922B",
};

function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);
  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        let best: string | null = null;
        let max = 0;
        for (const [id, r] of visible) if (r > max) [best, max] = [id, r];
        setActive((best as SectionId) ?? null);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.01, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function LangSwitch({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useLang();
  const opts: { id: Lang; label: string }[] = [
    { id: "kk", label: "ҚАЗ" },
    { id: "ru", label: "РУС" },
  ];
  return (
    <div
      role="group"
      aria-label={t.nav.lang}
      className={`relative flex items-center bg-white p-1 shadow-[0_3px_0_#FFD8A8] ${compact ? "gap-0.5" : "gap-1"}`}
      style={{ borderRadius: "22px 26px 20px 24px / 24px 20px 26px 22px" }}
    >
      {opts.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => setLang(o.id)}
          aria-pressed={lang === o.id}
          lang={o.id}
          className={`relative min-h-[38px] min-w-[46px] px-2.5 text-sm font-black transition-colors ${
            lang === o.id ? "text-white" : "text-brown hover:text-orange-deep"
          }`}
        >
          {lang === o.id && (
            <motion.span
              layoutId={compact ? "lang-pill-m" : "lang-pill"}
              className="absolute inset-0 bg-orange"
              style={{ borderRadius: "18px 22px 16px 20px / 20px 16px 22px 18px" }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
            />
          )}
          <span className="relative">{o.label}</span>
        </button>
      ))}
    </div>
  );
}

function Logo({ onClick }: { onClick?: () => void }) {
  const { t } = useLang();
  return (
    <a
      href="#home"
      onClick={(e) => onAnchorClick(e, "home", onClick)}
      aria-label={t.nav.home}
      className="group flex shrink-0 items-center gap-2"
    >
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(logo.src)} alt="" className="h-10 w-auto sm:h-11" />
      ) : (
        <span className="relative block h-10 w-10 transition-transform duration-500 group-hover:rotate-12 sm:h-11 sm:w-11">
          <Sun face className="h-full w-full" />
        </span>
      )}
      <span className="relative text-[1.45rem] font-black leading-none tracking-tight text-brown-deep sm:text-[1.6rem]">
        Нұр<span className="text-orange">бала</span>
        <Leaf color="green" className="anim-wiggle absolute -right-4 -top-2.5 w-4 rotate-12" />
      </span>
    </a>
  );
}

export function Header() {
  const { t } = useLang();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // Фактическая высота шапки → CSS-переменная --hh (для scroll-padding-top и высоты разделов)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () => document.documentElement.style.setProperty("--hh", `${Math.round(el.getBoundingClientRect().height)}px`);
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header ref={ref} className="fixed inset-x-0 top-0 z-50">
      <div className="relative bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex h-[60px] max-w-[1320px] items-center justify-between gap-3 px-4 sm:h-[64px] sm:px-6">
          <Logo onClick={() => setOpen(false)} />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => onAnchorClick(e, id)}
                    aria-current={active === id ? "true" : undefined}
                    className={`relative block px-3 py-2 text-[0.95rem] font-extrabold transition-colors ${
                      active === id ? "text-brown-deep" : "text-brown hover:text-orange-deep"
                    }`}
                  >
                    {active === id && (
                      <motion.span
                        layoutId="nav-blob"
                        className="absolute inset-0 -z-0"
                        style={{ background: NAV_COLORS[id], opacity: 0.32, borderRadius: "46% 54% 42% 58% / 58% 44% 56% 42%" }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{t.nav[id]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LangSwitch compact />
            <button
              type="button"
              className="relative grid h-11 w-12 place-items-center xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              onClick={() => setOpen((v) => !v)}
            >
              <Shape shape="cloud" color="#FFD43B" className="inset-0" />
              <span className="relative block h-4 w-5">
                <span className={`absolute left-0 h-[3px] w-5 rounded-full bg-brown-deep transition-all duration-300 ${open ? "top-[7px] rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-[7px] h-[3px] w-5 rounded-full bg-brown-deep transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-[3px] w-5 rounded-full bg-brown-deep transition-all duration-300 ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
              </span>
            </button>
          </div>
        </div>
        {/* волнистый низ шапки */}
        <svg aria-hidden viewBox="0 0 1440 16" preserveAspectRatio="none" className="absolute left-0 top-full h-3 w-full">
          <path d="M0 0h1440v4c-60 8-120 10-180 4s-120-8-180 0-120 8-180 2-120-8-180 0-120 8-180 2-120-8-180 0-120 6-180 0V0Z" fill="#FFF5E1" fillOpacity=".95" />
        </svg>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 top-[var(--hh)] -z-10 bg-brown-deep/25 xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              key="menu"
              id="mobile-menu"
              aria-label="Mobile"
              className="absolute inset-x-3 top-[calc(100%+10px)] max-h-[calc(100svh-var(--hh)-24px)] overflow-y-auto bg-white px-4 pb-5 pt-4 shadow-[0_10px_0_#FFD8A8] xl:hidden"
              style={{ borderRadius: "34px 40px 46px 38px / 38px 34px 44px 40px" }}
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
            >
              <ul className="grid grid-cols-1 gap-1.5 min-[400px]:grid-cols-2">
                {SECTIONS.map((id, i) => (
                  <motion.li key={id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => onAnchorClick(e, id, () => setOpen(false))}
                      aria-current={active === id ? "true" : undefined}
                      className="relative flex min-h-[50px] items-center gap-3 px-3 py-2 text-[1.05rem] font-extrabold text-brown-deep"
                      style={{ borderRadius: "22px 28px 20px 26px / 26px 20px 28px 22px", background: active === id ? `${NAV_COLORS[id]}40` : "#FFF8EC" }}
                    >
                      <span className="relative grid h-8 w-8 shrink-0 place-items-center">
                        <Shape shape={(["flower", "sun", "blob", "cloud", "egg", "star", "drop"] as const)[i]} color={NAV_COLORS[id]} className="inset-0" />
                        <span className="relative text-xs font-black text-white">{i + 1}</span>
                      </span>
                      {t.nav[id]}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
