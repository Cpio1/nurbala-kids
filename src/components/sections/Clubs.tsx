"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { clubPhotos, type Photo as PhotoT } from "@/lib/media";
import { ClubArt, Cloud, Flower, House, Leaf, Tree } from "../decor/Art";
import { Lightbox } from "../ui/Lightbox";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";
import { maskStyle, type ShapeName } from "../ui/shapes";

/** У каждого занятия — своя форма «пятна» и свой цвет: город занятий, а не сетка карточек. */
const LOOK: { shape: ShapeName; bg: string; ribbon: string; tilt: number }[] = [
  { shape: "flower", bg: "#FFE0B8", ribbon: "#FF922B", tilt: -3 },
  { shape: "blob", bg: "#FFF0A8", ribbon: "#F5A623", tilt: 2 },
  { shape: "cloud", bg: "#DDEFC6", ribbon: "#7CB342", tilt: -2 },
  { shape: "sun", bg: "#FFE7A0", ribbon: "#FF922B", tilt: 3 },
  { shape: "egg", bg: "#DDEFC6", ribbon: "#7CB342", tilt: 2 },
  { shape: "blob2", bg: "#FFD9C2", ribbon: "#F2703C", tilt: -3 },
  { shape: "blob3", bg: "#FFF0A8", ribbon: "#F5A623", tilt: 2 },
  { shape: "drop", bg: "#FFE0B8", ribbon: "#FF922B", tilt: -2 },
];

/** Кружки, для которых есть реальные фото кабинетов (в порядке списка). */
const PHOTO_CLUBS = Object.keys(clubPhotos)
  .map(Number)
  .sort((a, b) => a - b);
const PHOTOS = PHOTO_CLUBS.map((i) => clubPhotos[i]).filter((p): p is PhotoT => !!p);

export function Clubs() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Section id="clubs" color="#FFE9D2" background="linear-gradient(180deg,#FFE9D2 0%,#FFF1E0 100%)" wave={0}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Cloud className="anim-cloud absolute left-[3%] top-[6%] w-[clamp(50px,5.5vw,86px)]" />
        <Cloud className="anim-cloud absolute right-[4%] top-[10%] w-[clamp(42px,4.5vw,72px)]" style={{ ["--dur" as string]: "21s" }} />
        {/* улица городка занятий */}
        <div className="absolute bottom-2 left-[2%] hidden items-end gap-1 lg:flex">
          <House className="w-11" roof="#FFC933" variant={1} />
          <Tree crown="orange" className="w-9" />
        </div>
        <div className="absolute bottom-2 right-[2%] hidden items-end gap-1 lg:flex">
          <Flower className="w-4" />
          <Tree crown="green" className="w-8" />
          <House className="w-10" roof="#8BC34A" variant={2} />
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
        <SectionTitle
          title={t.clubs.title}
          lead={t.clubs.lead}
          underline="#FF922B"
          accent={
            <svg viewBox="0 0 40 40" aria-hidden>
              <path d="M20 3l4.6 9.6 10.4 1.3-7.6 7.2 2 10.4L20 26.4l-9.4 5.1 2-10.4L5 13.9l10.4-1.3Z" fill="#FFD43B" stroke="#6D4C41" strokeWidth="2.4" strokeLinejoin="round" />
            </svg>
          }
        />

        <ul className="mx-auto mt-[clamp(16px,3.5svh,36px)] grid max-w-[980px] grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-6 md:grid-cols-4 md:gap-y-[clamp(14px,3svh,30px)]">
          {t.clubs.items.map((name, i) => {
            const look = LOOK[i];
            return (
              <motion.li
                key={i}
                className="group flex flex-col items-center"
                initial={{ opacity: 0, y: 30, scale: 0.85 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 190, damping: 14, delay: (i % 4) * 0.07 + Math.floor(i / 4) * 0.12 }}
              >
                <motion.div
                  className="relative aspect-square w-[clamp(112px,38vw,150px)] md:w-[clamp(110px,min(13vw,19svh),156px)]"
                  style={{ rotate: look.tilt }}
                  whileHover={{ y: [0, 4, -12, 0], scaleY: [1, 0.9, 1.07, 1], scaleX: [1, 1.07, 0.96, 1], rotate: [look.tilt, look.tilt, -look.tilt, look.tilt] }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <span aria-hidden className="absolute inset-0" style={{ ...maskStyle(look.shape), background: look.bg }} />
                  <span
                    aria-hidden
                    className="absolute inset-0 translate-x-[5px] translate-y-[6px] -z-10 opacity-40"
                    style={{ ...maskStyle(look.shape), background: look.ribbon }}
                  />
                  {clubPhotos[i] ? (
                    /* реальное фото кабинета в той же фигуре, по нажатию — полноэкранный просмотр */
                    <button
                      type="button"
                      onClick={() => setOpen(PHOTO_CLUBS.indexOf(i))}
                      aria-label={`${t.gallery.open}: ${name}`}
                      className="absolute inset-[7%] cursor-zoom-in"
                      style={maskStyle(look.shape)}
                    >
                      <Photo photo={clubPhotos[i]!} alt={name} focus="50% 55%" />
                    </button>
                  ) : (
                    <ClubArt index={i} className="absolute inset-[9%] h-[82%] w-[82%]" />
                  )}
                  {i % 3 === 0 && <Leaf color="yellow" className="absolute -right-1 -top-1 w-[16%] rotate-12" />}
                </motion.div>
                {/* название на флажке-ленточке */}
                <span className="relative -mt-2 inline-flex min-h-[36px] items-center px-4 py-1 text-center text-[clamp(0.92rem,0.85rem+0.25vw,1.04rem)] font-black leading-tight text-white">
                  <svg aria-hidden viewBox="0 0 160 40" preserveAspectRatio="none" className="absolute inset-0 -z-0 h-full w-full">
                    <path d="M10 4h140l-8 16 8 16H10l8-16Z" fill={look.ribbon} />
                    <path d="M18 9h124" stroke="#fff" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" opacity=".55" />
                  </svg>
                  <span className="relative px-1">{name}</span>
                </span>
              </motion.li>
            );
          })}
        </ul>
      </div>

      <Lightbox photos={PHOTOS} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </Section>
  );
}
