"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { groupPhotos } from "@/lib/media";
import { Bush, Cloud, Fence, Flower, Leaf, Mushroom, O, Tree } from "../decor/Art";
import { Lightbox } from "../ui/Lightbox";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";
import type { ShapeName } from "../ui/shapes";
import { ZoomPhoto } from "../ui/ZoomPhoto";

/** Игровые комнаты групп: высокая арка + овал + облако (асимметричный коллаж). */
const ROOMS: { shape: ShapeName; shadow: string; box: string; focus: string; tilt: number }[] = [
  { shape: "arch", shadow: "#FF922B", box: "left-0 top-[2%] h-[94%] w-[50%] z-0", focus: "40% 60%", tilt: -2 },
  { shape: "egg", shadow: "#8BC34A", box: "right-[3%] top-0 h-[56%] w-[44%] z-10", focus: "50% 60%", tilt: 4 },
  { shape: "cloud", shadow: "#FFD43B", box: "bottom-0 right-0 h-[44%] w-[58%] z-20", focus: "50% 55%", tilt: -3 },
];

function RoomsCollage({ onOpen, className }: { onOpen: (i: number) => void; className?: string }) {
  const { t } = useLang();
  if (groupPhotos.length === 0) return null;
  return (
    <div className={`relative aspect-[1.12] ${className ?? ""}`}>
      {groupPhotos.map((p, i) => {
        const r = ROOMS[i];
        if (!r) return null;
        return (
          <ZoomPhoto
            key={p.src}
            photo={p}
            alt={`${t.groups.title} — ${t.gallery.photo} ${i + 1}`}
            label={`${t.gallery.open}: ${t.groups.title} ${i + 1}`}
            shape={r.shape}
            shadow={r.shadow}
            inset={i === 0 ? 7 : 5}
            offset={[6, 7]}
            focus={r.focus}
            onOpen={() => onOpen(i)}
            className={`absolute ${r.box}`}
            style={{ rotate: `${r.tilt}deg` }}
          />
        );
      })}
      <Leaf color="orange" className="anim-wiggle pointer-events-none absolute -left-[3%] bottom-[2%] z-30 w-[9%] -rotate-12" />
    </div>
  );
}

const HOUSES = [
  { wall: "#FFBE7A", roof: "#FF922B", trim: "#F0761A", sign: "#FFF5E1" },
  { wall: "#FFE07A", roof: "#FFB938", trim: "#F5A623", sign: "#FFFDF4" },
  { wall: "#B5DC80", roof: "#7CB342", trim: "#5E9A28", sign: "#F4FAE8" },
] as const;

/** Три разных мультяшных домика: двускатная крыша с трубой, купол с флажком, мансарда с черепицей. */
function GroupHouseArt({ i }: { i: number }) {
  const c = HOUSES[i];
  return (
    <svg viewBox="0 0 200 220" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
      {/* тень */}
      <ellipse cx="100" cy="214" rx="86" ry="7" fill="#795548" opacity=".14" />
      {i === 0 && <path d="M138 52V16c0-3 2-5 5-5h12c3 0 5 2 5 5v54Z" fill="#BCAAA4" stroke={O} strokeWidth="3" strokeLinejoin="round" />}
      {i === 0 && (
        <g className="anim-cloud" style={{ ["--drift" as string]: "8px", ["--dur" as string]: "6s" }}>
          <circle cx="160" cy="4" r="5" fill="#fff" opacity=".85" />
          <circle cx="170" cy="-6" r="7" fill="#fff" opacity=".7" />
        </g>
      )}
      {i === 1 && (
        <g>
          <path d="M100 18V-6" stroke={O} strokeWidth="3" strokeLinecap="round" />
          <path className="anim-wiggle" style={{ transformOrigin: "100px -4px" }} d="M101-6l22 6-22 7Z" fill="#8BC34A" stroke={O} strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      )}
      {/* стены */}
      <path d="M28 96c-3 40-2 78 1 114h142c3-36 4-74 1-114Z" fill={c.wall} stroke={O} strokeWidth="3" strokeLinejoin="round" />
      {/* крыши */}
      {i === 0 && (
        <path d="M10 100 94 26c4-3 8-3 12 0l84 74c3 6-1 10-7 10H17c-6 0-10-4-7-10Z" fill={c.roof} stroke={O} strokeWidth="3" strokeLinejoin="round" />
      )}
      {i === 1 && (
        <path d="M12 104C16 52 54 18 100 16c46 2 84 36 88 88 0 5-4 7-8 7H20c-4 0-8-2-8-7Z" fill={c.roof} stroke={O} strokeWidth="3" strokeLinejoin="round" />
      )}
      {i === 2 && (
        <>
          <path d="M8 102 50 38c4-6 10-9 17-9h66c7 0 13 3 17 9l42 64c3 6 0 9-6 9H14c-6 0-9-3-6-9Z" fill={c.roof} stroke={O} strokeWidth="3" strokeLinejoin="round" />
          <path d="M30 80c8 6 16 6 24 0s16-6 24 0 16 6 24 0 16-6 24 0 16 6 24 0 14-6 20-2M46 56c8 6 16 6 24 0s16-6 24 0 16 6 24 0 16-6 24 0" stroke={c.trim} strokeWidth="3.4" fill="none" strokeLinecap="round" />
        </>
      )}
      {/* окошко на чердаке */}
      {i === 0 && (
        <>
          <circle cx="100" cy="72" r="15" fill="#FFF7D6" stroke={O} strokeWidth="2.6" />
          <path d="M100 57v30M85 72h30" stroke={O} strokeWidth="2" />
        </>
      )}
      {i === 1 && (
        <>
          <path d="M84 84c0-10 7-17 16-17s16 7 16 17Z" fill="#FFF7D6" stroke={O} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M100 67v17" stroke={O} strokeWidth="2" />
          <path d="M40 72c10-24 30-40 52-44" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".45" fill="none" />
        </>
      )}
      {i === 2 && (
        <>
          <rect x="86" y="40" width="28" height="22" rx="8" fill="#FFF7D6" stroke={O} strokeWidth="2.6" />
          <path d="M100 40v22" stroke={O} strokeWidth="2" />
        </>
      )}
      {/* наличник под крышей */}
      <path d="M30 120c6 5 12 5 18 0s12-5 18 0 12 5 18 0 12-5 18 0 12 5 18 0 12-5 18 0 12 5 18 0 12-5 16 0" stroke={c.trim} strokeWidth="3" fill="none" strokeLinecap="round" opacity=".6" />
      {/* цветы у стены */}
      <circle cx="40" cy="206" r="5" fill="#FF6F6F" stroke={O} strokeWidth="1.6" />
      <circle cx="52" cy="208" r="4" fill="#FFD43B" stroke={O} strokeWidth="1.6" />
      <circle cx="160" cy="207" r="4.5" fill="#FFF5E1" stroke={O} strokeWidth="1.6" />
    </svg>
  );
}

function DesktopHouse({ i, big, label, text }: { i: number; big: string; label: string; text: string }) {
  return (
    <motion.li
      className="relative aspect-[200/220] w-[clamp(190px,26vw,260px)] lg:w-[clamp(170px,min(16vw,37svh),236px)] [@media(min-width:1024px)_and_(max-height:800px)]:w-[clamp(160px,min(15vw,33svh),206px)]"
      style={{ marginBottom: i === 1 ? 28 : 0 }}
      initial={{ opacity: 0, y: 60, scaleY: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scaleY: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", stiffness: 170, damping: 12, delay: 0.12 * i }}
      whileHover={{ y: [0, 3, -10, 0], scaleY: [1, 0.95, 1.04, 1], scaleX: [1, 1.03, 0.98, 1], transition: { duration: 0.55 } }}
    >
      <GroupHouseArt i={i} />
      <div className="absolute inset-x-[16%] bottom-[6%] top-[50%] flex flex-col items-center justify-center text-center">
        <span className="text-[clamp(1.9rem,1.2rem+1.6vw,2.7rem)] font-black leading-none text-brown-deep [text-shadow:0_3px_0_rgba(255,255,255,0.7)]">
          {big}
        </span>
        <span className="text-[0.95rem] font-black leading-tight text-brown-deep">{label}</span>
        <span className="mt-1 text-[clamp(0.8rem,0.7rem+0.25vw,0.92rem)] font-bold leading-tight text-brown-deep/85">{text}</span>
      </div>
    </motion.li>
  );
}

export function Groups() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Section id="groups" color="#FFF0DA" background="linear-gradient(180deg,#FFF0DA 0%,#FFE6C4 100%)" wave={1}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Cloud className="anim-cloud absolute left-[5%] top-[8%] w-[clamp(54px,6vw,92px)]" />
        <Cloud className="anim-cloud absolute right-[8%] top-[14%] w-[clamp(44px,5vw,76px)]" style={{ ["--dur" as string]: "22s", ["--drift" as string]: "-18px" }} />
        <Leaf color="red" className="absolute left-[12%] top-[34%] hidden w-5 rotate-45 lg:block" />
        <Leaf color="yellow" className="absolute right-[14%] top-[40%] hidden w-4 -rotate-12 lg:block" />
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <SectionTitle
          title={t.groups.title}
          lead={t.groups.lead}
          underline="#FF922B"
          accent={
            <svg viewBox="0 0 40 40" aria-hidden>
              <path d="M4 20 18 7c1-1 3-1 4 0l14 13v15H4Z" fill="#FF922B" stroke={O} strokeWidth="2.4" strokeLinejoin="round" />
              <rect x="15" y="24" width="10" height="11" rx="5" fill="#8BC34A" stroke={O} strokeWidth="2" />
            </svg>
          }
        />

        <div className="mx-auto mt-[clamp(18px,4svh,44px)] hidden max-w-[1140px] items-end gap-[clamp(20px,2.6vw,40px)] md:block lg:grid lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        {/* ── десктоп: компактная улица из трёх домиков на холме ── */}
        <div className="relative mx-auto w-full max-w-[980px]">
          <ul className="relative z-10 flex items-end justify-center gap-[clamp(14px,3vw,44px)]">
            {t.groups.houses.map((h, i) => (
              <DesktopHouse key={i} i={i} {...h} />
            ))}
          </ul>
          {/* деревья между домиками */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-3 z-0 flex justify-between px-[2%]">
            <Tree crown="red" className="w-[clamp(40px,4.4vw,62px)]" />
            <Tree crown="green" className="w-[clamp(36px,4vw,56px)]" style={{ ["--dur" as string]: "6s" }} />
          </div>
          <svg aria-hidden viewBox="0 0 1000 60" preserveAspectRatio="none" className="relative -mt-6 h-[48px] w-full">
            <path d="M0 40C140 10 300 4 500 14s360 30 500 6v40H0Z" fill="#A9D373" />
            <path d="M0 52c200-18 420-22 620-10s300 12 380 4v14H0Z" fill="#8BC34A" />
            <path d="M120 44c120-18 260-22 380-14s260 8 380-6" stroke="#E9C38F" strokeWidth="6" strokeDasharray="3 16" strokeLinecap="round" fill="none" />
          </svg>
          <div aria-hidden className="pointer-events-none absolute -bottom-1 left-[7%] flex items-end gap-1">
            <Fence className="w-16" posts={4} />
            <Mushroom className="w-5" />
          </div>
          <div aria-hidden className="pointer-events-none absolute -bottom-1 right-[8%] flex items-end gap-1">
            <Flower className="w-4" petal="#FF922B" />
            <Bush className="w-12" />
          </div>
        </div>
        {/* ── фото игровых комнат рядом с улицей (ноутбук) ── */}
        <RoomsCollage onOpen={setOpen} className="mx-auto mt-8 w-full max-w-[520px] lg:mt-0 lg:max-w-[min(100%,calc(46svh*1.12))] [@media(min-width:1024px)_and_(max-height:800px)]:max-w-[min(100%,calc(42svh*1.12))]" />
        </div>

        {/* ── телефон: домики зигзагом вдоль дорожки, текст рядом ── */}
        <ul className="relative mx-auto mt-6 grid max-w-[460px] gap-4 md:hidden">
          <svg aria-hidden viewBox="0 0 100 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 -z-0 h-full w-full">
            <path d="M28 20C70 50 80 80 70 110S20 150 28 190s50 60 44 100" stroke="#E0A867" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
          </svg>
          {t.groups.houses.map((h, i) => (
            <motion.li
              key={i}
              className={`relative z-10 flex items-center gap-3 ${i % 2 ? "flex-row-reverse text-right" : ""}`}
              initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ type: "spring", stiffness: 160, damping: 15 }}
            >
              <div className="relative aspect-[200/220] w-[clamp(118px,36vw,150px)] shrink-0">
                <GroupHouseArt i={i} />
                <div className="absolute inset-x-[16%] bottom-[9%] top-[54%] flex flex-col items-center justify-center text-center">
                  <span className="text-[1.75rem] font-black leading-none text-brown-deep">{h.big}</span>
                  <span className="text-[0.82rem] font-black leading-tight text-brown-deep">{h.label}</span>
                </div>
              </div>
              <p className="relative px-3 py-2 text-[1rem] font-extrabold leading-snug text-brown-deep">
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10"
                  style={{ background: "#FFFFFFB8", borderRadius: i % 2 ? "26px 18px 30px 14px / 20px 28px 16px 26px" : "18px 28px 14px 30px / 28px 18px 26px 16px" }}
                />
                {h.text}
              </p>
            </motion.li>
          ))}
        </ul>
        {/* ── телефон: фото игровых комнат под домиками ── */}
        <RoomsCollage onOpen={setOpen} className="mx-auto mt-8 w-[94%] max-w-[440px] md:hidden" />
      </div>

      <Lightbox photos={groupPhotos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </Section>
  );
}
