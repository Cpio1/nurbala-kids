"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { galleryPhotos } from "@/lib/media";
import { site } from "@/lib/site";
import { Arrow, Cloud, House, InstagramIcon, Leaf, OvalLeaf, Sun, Tree } from "../decor/Art";
import { Lightbox } from "../ui/Lightbox";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";
import { ShapeFrame } from "../ui/ShapeFrame";
import type { ShapeName } from "../ui/shapes";

/**
 * Страница альбома на ноутбуке: 5 фото — одно высокое (арка, под вертикальные снимки)
 * и четыре поменьше в облаках, овалах и пятнах. На чётных страницах высокое фото справа.
 */
const PER_PAGE = 5;
const FRAMES: { shape: ShapeName; shadow: string; tilt: number }[] = [
  { shape: "arch", shadow: "#FF922B", tilt: -1.5 },
  { shape: "cloud", shadow: "#FFD43B", tilt: 2 },
  { shape: "egg", shadow: "#8BC34A", tilt: -2 },
  { shape: "blob3", shadow: "#8BC34A", tilt: 1.5 },
  { shape: "blob2", shadow: "#FFD43B", tilt: -2.5 },
];
const MOBILE_FRAMES: ShapeName[] = ["arch", "egg", "blob", "blob3", "blob2"];

function NavLeaf({ dir, onClick, label, color }: { dir: "left" | "right"; onClick: () => void; label: string; color: "orange" | "green" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="relative grid h-12 w-12 shrink-0 place-items-center text-white transition-transform hover:scale-110 active:scale-95"
    >
      <Leaf color={color} className={`absolute inset-0 h-full w-full ${dir === "left" ? "-rotate-90" : "rotate-90"}`} />
      <Arrow dir={dir} className="relative h-5 w-5" />
    </button>
  );
}

function EmptyAlbum() {
  const { t } = useLang();
  const scenes = [
    { shape: "blob" as const, shadow: "#FFD43B", node: <Sun className="w-[52%]" />, bg: "#E3F4FB" },
    { shape: "egg" as const, shadow: "#8BC34A", node: <House className="w-[58%]" roof="#FF922B" variant={2} />, bg: "#FFF6CF" },
    { shape: "flower" as const, shadow: "#FF922B", node: <Tree crown="orange" className="w-[42%]" />, bg: "#ECF6DC" },
  ];
  return (
    <div className="mx-auto mt-6 max-w-[760px] text-center">
      <ul className="flex items-center justify-center gap-[clamp(10px,3vw,28px)]">
        {scenes.map((s, i) => (
          <li key={i} style={{ rotate: `${(i - 1) * 4}deg` }}>
            <ShapeFrame shape={s.shape} shadow={s.shadow} inset={7} offset={[6, 7]} className="aspect-square w-[clamp(86px,24vw,170px)] [@media(min-width:1024px)_and_(max-height:800px)]:w-[clamp(86px,20svh,150px)]">
              <div className="grid h-full w-full place-items-center" style={{ background: s.bg }}>
                {s.node}
              </div>
            </ShapeFrame>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-lg font-black text-brown-deep">{t.gallery.empty}</p>
      <p className="mt-1 font-semibold text-brown">{t.gallery.emptyHint}</p>
      <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-orange mt-4">
        <InstagramIcon className="h-5 w-5" /> {site.instagramHandle}
      </a>
    </div>
  );
}

export function Gallery() {
  const { t } = useLang();
  const photos = galleryPhotos;
  const [open, setOpen] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const [slide, setSlide] = useState(0);
  const [dir, setDir] = useState(1);
  const pages = Math.max(1, Math.ceil(photos.length / PER_PAGE));
  const pagePhotos = photos.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  const turn = (step: number) => {
    setDir(step);
    setPage((p) => (p + step + pages) % pages);
  };
  const slideTo = (step: number) => {
    setDir(step);
    setSlide((s) => (s + step + photos.length) % photos.length);
  };
  const onSwipe = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -400) slideTo(1);
    else if (info.offset.x > 50 || info.velocity.x > 400) slideTo(-1);
  };

  return (
    <Section id="gallery" color="#E6F4F1" background="linear-gradient(180deg,#E6F4F1 0%,#EEF7DF 100%)" wave={1}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Cloud className="anim-cloud absolute left-[4%] top-[8%] w-[clamp(50px,5.5vw,88px)]" />
        <OvalLeaf color="orange" className="absolute right-[6%] top-[16%] w-5 rotate-[30deg]" />
        <Leaf color="yellow" className="absolute bottom-[8%] left-[5%] hidden w-6 -rotate-12 md:block" />
        <Leaf color="red" className="absolute bottom-[12%] right-[4%] hidden w-5 rotate-45 md:block" />
      </div>

      <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6">
        <SectionTitle
          title={t.gallery.title}
          lead={t.gallery.lead}
          underline="#FFD43B"
          accent={
            <svg viewBox="0 0 40 40" aria-hidden>
              <rect x="4" y="9" width="32" height="24" rx="8" fill="#8BC34A" stroke="#6D4C41" strokeWidth="2.4" />
              <circle cx="20" cy="21" r="6.5" fill="#FFF5E1" stroke="#6D4C41" strokeWidth="2.2" />
              <rect x="10" y="5" width="9" height="6" rx="2.5" fill="#FF922B" stroke="#6D4C41" strokeWidth="2" />
            </svg>
          }
        />

        {photos.length === 0 ? (
          <EmptyAlbum />
        ) : (
          <>
            {/* ── десктоп / планшет: страница альбома 3 × 2 ── */}
            <div className="mx-auto mt-[clamp(16px,3svh,32px)] hidden w-[min(100%,920px,calc(92svh+40px))] md:block [@media(min-width:1024px)_and_(max-height:800px)]:w-[min(100%,calc(86svh+20px))]">
              <div className="relative">
                <AnimatePresence mode="wait" initial={false} custom={dir}>
                  <motion.ul
                    key={page}
                    className="grid grid-cols-3 grid-rows-2 gap-x-[clamp(16px,2.4vw,30px)] gap-y-[clamp(14px,2.6svh,26px)]"
                    initial={{ opacity: 0, x: dir * 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir * -40 }}
                    transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  >
                    {pagePhotos.map((p, i) => {
                      const f = FRAMES[i % FRAMES.length];
                      const idx = page * PER_PAGE + i;
                      const tall = i === 0;
                      // высокая арка — слева на нечётных страницах и справа на чётных
                      const place = tall ? (page % 2 ? "col-start-3 row-span-2 row-start-1" : "col-start-1 row-span-2 row-start-1") : "";
                      return (
                        <motion.li
                          key={p.src}
                          className={place}
                          style={{ rotate: f.tilt }}
                          whileHover={{ rotate: 0, y: -6, scale: 1.03 }}
                          transition={{ type: "spring", stiffness: 300, damping: 18 }}
                        >
                          <button type="button" onClick={() => setOpen(idx)} aria-label={`${t.gallery.open} ${idx + 1}`} className="block h-full w-full cursor-zoom-in">
                            <ShapeFrame shape={f.shape} shadow={f.shadow} inset={6} offset={[6, 7]} className={tall ? "h-full w-full" : "aspect-[4/3] w-full"}>
                              <Photo photo={p} alt={`${t.gallery.photo} ${idx + 1}`} focus="50% 50%" />
                            </ShapeFrame>
                          </button>
                        </motion.li>
                      );
                    })}
                  </motion.ul>
                </AnimatePresence>
              </div>
              {pages > 1 && (
                <div className="mt-[clamp(12px,2.4svh,22px)] flex items-center justify-center gap-4">
                  <NavLeaf dir="left" onClick={() => turn(-1)} label={t.gallery.prev} color="orange" />
                  <div className="flex items-center gap-2" role="group" aria-label={t.gallery.page}>
                    {Array.from({ length: pages }).map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setDir(i > page ? 1 : -1);
                          setPage(i);
                        }}
                        aria-label={`${t.gallery.page} ${i + 1}`}
                        aria-current={i === page ? "page" : undefined}
                        className="grid h-8 w-8 place-items-center"
                      >
                        <span className={`block transition-all ${i === page ? "h-4 w-4 bg-orange" : "h-2.5 w-2.5 bg-brown-soft"}`} style={{ borderRadius: "50% 50% 50% 0" }} />
                      </button>
                    ))}
                  </div>
                  <NavLeaf dir="right" onClick={() => turn(1)} label={t.gallery.next} color="green" />
                </div>
              )}
            </div>

            {/* ── телефон: свайп-слайдер ── */}
            <div className="mx-auto mt-5 w-[min(100%,400px,calc((100svh-210px)*0.8))] md:hidden">
              <div className="relative aspect-[4/5] w-full touch-pan-y">
                <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                  <motion.button
                    key={photos[slide].src}
                    type="button"
                    className="absolute inset-0 block"
                    onClick={() => setOpen(slide)}
                    aria-label={`${t.gallery.open} ${slide + 1}`}
                    drag={photos.length > 1 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.5}
                    onDragEnd={onSwipe}
                    initial={{ opacity: 0, x: dir * 60, rotate: dir * 3 }}
                    animate={{ opacity: 1, x: 0, rotate: FRAMES[slide % FRAMES.length].tilt / 2 }}
                    exit={{ opacity: 0, x: dir * -60 }}
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                  >
                    <ShapeFrame shape={MOBILE_FRAMES[slide % MOBILE_FRAMES.length]} shadow={FRAMES[slide % FRAMES.length].shadow} inset={6} offset={[6, 7]} className="h-full w-full">
                      <Photo photo={photos[slide]} alt={`${t.gallery.photo} ${slide + 1}`} />
                    </ShapeFrame>
                  </motion.button>
                </AnimatePresence>
              </div>
              {photos.length > 1 && (
                <div className="mt-4 flex items-center justify-between gap-3">
                  <NavLeaf dir="left" onClick={() => slideTo(-1)} label={t.gallery.prev} color="orange" />
                  <span className="text-base font-black text-brown-deep" aria-live="polite">
                    {slide + 1} {t.gallery.of} {photos.length}
                  </span>
                  <NavLeaf dir="right" onClick={() => slideTo(1)} label={t.gallery.next} color="green" />
                </div>
              )}
            </div>
          </>
        )}
      </div>

      <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </Section>
  );
}
