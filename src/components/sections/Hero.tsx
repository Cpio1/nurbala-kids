"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { hero2Photo, heroPhoto, heroPhotos, heroVideo } from "@/lib/media";
import { site } from "@/lib/site";
import { Bird, Bush, Cloud, Fence, Flower, Hills, House, Leaf, Mushroom, PhoneIcon, Sun, Tree, WhatsAppIcon } from "../decor/Art";
import { FallingLeaves } from "../decor/FallingLeaves";
import { HeroVideo } from "../ui/HeroVideo";
import { Lightbox } from "../ui/Lightbox";
import { Shape } from "../ui/ShapeFrame";
import { ZoomPhoto } from "../ui/ZoomPhoto";
import type { ShapeName } from "../ui/shapes";

const BADGES: { shape: ShapeName; color: string; text: string; tilt: number }[] = [
  { shape: "blob3", color: "#FFFFFF", text: "#5D4037", tilt: -3 },
  { shape: "flower", color: "#FFD43B", text: "#5D4037", tilt: 2 },
  { shape: "blob", color: "#8BC34A", text: "#FFFFFF", tilt: -2 },
  { shape: "egg", color: "#FF922B", text: "#FFFFFF", tilt: 3 },
];

const LEAVES = [
  { left: "6%", size: 22, dur: 15, delay: 0, color: "orange" as const },
  { left: "22%", size: 16, dur: 18, delay: 4, color: "yellow" as const, oval: true },
  { left: "41%", size: 20, dur: 16, delay: 8, color: "red" as const, mobile: false },
  { left: "58%", size: 15, dur: 19, delay: 2, color: "yellow" as const, oval: true },
  { left: "74%", size: 22, dur: 17, delay: 6, color: "orange" as const },
  { left: "90%", size: 17, dur: 20, delay: 10, color: "green" as const, mobile: false },
];

export function Hero() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const openPhoto = (p: typeof heroPhoto) => setOpen(p ? heroPhotos.indexOf(p) : null);

  return (
    <section
      id="home"
      className="relative isolate overflow-x-clip pb-[clamp(70px,11svh,120px)] pt-[calc(var(--hh)+clamp(14px,3svh,36px))] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center"
      style={{ background: "linear-gradient(180deg, #D9F1FA 0%, #FFF3CF 46%, #FFE9C2 100%)" }}
    >
      {/* ── небо ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Cloud className="anim-cloud absolute left-[3%] top-[16%] w-[clamp(70px,9vw,130px)]" />
        <Cloud className="anim-cloud absolute left-[38%] top-[10%] hidden w-[clamp(60px,6vw,96px)] md:block" style={{ ["--dur" as string]: "24s", ["--drift" as string]: "-30px" }} />
        <Cloud className="anim-cloud absolute right-[4%] top-[22%] w-[clamp(64px,7vw,110px)]" style={{ ["--dur" as string]: "20s" }} />
        <Bird className="absolute left-[30%] top-[20%] w-6 opacity-70" />
        <Bird className="absolute left-[33%] top-[24%] w-4 opacity-60" />
      </div>
      <FallingLeaves items={LEAVES} fall="100svh" />

      <div className="mx-auto grid w-full max-w-[1240px] gap-x-[clamp(24px,4vw,64px)] gap-y-6 px-4 [grid-template-areas:'title'_'media'_'badges'_'cta'] sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-y-5 lg:[grid-template-areas:'title_media'_'badges_media'_'cta_media']">
        {/* ── заголовок ── */}
        <motion.div
          className="text-center [grid-area:title] lg:self-end lg:text-left"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
        >
          <h1 className="font-black leading-[0.98] text-brown-deep">
            {t.hero.kicker && (
              <span className="mb-1 block text-[clamp(1.35rem,0.9rem+1.8vw,2.3rem)] tracking-tight">{t.hero.kicker}</span>
            )}
            <span className="relative inline-block text-[clamp(2.9rem,1.6rem+5.4vw,5.6rem)] tracking-tight text-orange [text-shadow:0_4px_0_#FFD43B] [@media(min-width:1024px)_and_(max-height:800px)]:text-[clamp(2.6rem,1.4rem+4vw,4.4rem)]">
              {t.hero.title}
              <Leaf color="green" className="anim-wiggle absolute -right-[0.42em] -top-[0.12em] w-[0.38em] rotate-12" />
            </span>
            {t.hero.titleTail && (
              <span className="mt-1 block text-[clamp(1.6rem,1rem+2.4vw,2.8rem)] tracking-tight">{t.hero.titleTail}</span>
            )}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[clamp(1.08rem,0.95rem+0.6vw,1.4rem)] font-extrabold leading-snug text-brown lg:mx-0">
            {t.hero.subtitle}
          </p>
        </motion.div>

        {/* ── фото + второй медиафайл ── */}
        <motion.div
          className="relative mx-auto w-full max-w-[min(92vw,430px)] [grid-area:media] lg:max-w-none"
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.1 }}
        >
          {/* main-page — фото здания (вертикальное), овальная «капля» без растягивания */}
          <div className="relative ml-auto aspect-[0.9] w-[88%] lg:w-[min(100%,calc(64svh*0.9),480px)] [@media(min-width:1024px)_and_(max-height:800px)]:w-[min(100%,calc(58svh*0.9),420px)]">
            <Sun className="pointer-events-none absolute -right-[4%] -top-[7%] z-10 w-[20%]" />
            {heroPhoto && (
              <ZoomPhoto
                photo={heroPhoto}
                alt={t.hero.photoAlt}
                label={`${t.gallery.open}: ${t.hero.photoAlt}`}
                shape="egg"
                shadow="#FFD43B"
                inset={8}
                offset={[10, 12]}
                focus="50% 45%"
                priority
                onOpen={() => openPhoto(heroPhoto)}
                className="h-full w-full"
              />
            )}
            <Leaf color="orange" className="pointer-events-none absolute -left-[3%] top-[10%] w-[10%] -rotate-12" />
            <OvalLeafPair />
          </div>

          {/* main-page2: горизонтальное фото двора (облако) или видео (звук — по кнопке) */}
          <div className="absolute -bottom-[7%] left-0 aspect-[1.45] w-[56%] lg:-bottom-[5%] lg:-left-[4%] lg:w-[54%]">
            {heroVideo ? (
              <HeroVideo video={heroVideo} shape="cloud" frame="#FFFFFF" shadow="#8BC34A" className="h-full w-full" />
            ) : (
              hero2Photo && (
                <ZoomPhoto
                  photo={hero2Photo}
                  alt={t.hero.photoAlt}
                  label={`${t.gallery.open}: ${t.hero.photoAlt}`}
                  shape="cloud"
                  shadow="#8BC34A"
                  inset={7}
                  offset={[6, 8]}
                  focus="50% 55%"
                  priority
                  onOpen={() => openPhoto(hero2Photo)}
                  className="h-full w-full"
                />
              )
            )}
          </div>
        </motion.div>

        {/* ── значки ── */}
        <ul className="mx-auto grid w-full max-w-[440px] grid-cols-2 gap-2.5 pt-4 [grid-area:badges] sm:max-w-none sm:grid-cols-4 lg:mx-0 lg:max-w-[560px] lg:pt-0">
          {t.hero.badges.map((label, i) => {
            const b = BADGES[i];
            return (
              <motion.li
                key={i}
                className="relative grid min-h-[78px] place-items-center px-4 py-3 text-center lg:min-h-[84px]"
                style={{ rotate: b.tilt }}
                initial={{ opacity: 0, scale: 0.5, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 13, delay: 0.25 + i * 0.08 }}
                whileHover={{ y: [0, 2, -7, 0], scaleY: [1, 0.93, 1.06, 1], transition: { duration: 0.5 } }}
              >
                <Shape shape={b.shape} color={b.color} className="inset-0 drop-shadow-[0_4px_0_rgba(121,85,72,0.18)]" />
                <span className="relative text-[0.98rem] font-black leading-tight" style={{ color: b.text }}>
                  {label}
                </span>
              </motion.li>
            );
          })}
        </ul>

        {/* ── кнопки ── */}
        <motion.div
          className="flex flex-col items-stretch gap-3 [grid-area:cta] min-[400px]:flex-row min-[400px]:justify-center lg:justify-start"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-wa text-[1.05rem]">
            <WhatsAppIcon className="h-6 w-6" />
            {t.hero.whatsapp}
          </a>
          <a href={site.phoneHref} className="btn btn-ghost">
            <PhoneIcon className="h-5 w-5 text-orange" />
            {t.hero.call}
          </a>
        </motion.div>
      </div>

      {/* ── холмы и маленький городок ── */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[clamp(64px,11svh,120px)]">
        <Hills className="absolute inset-0 h-full w-full" />
        <div className="absolute bottom-[34%] left-[2%] flex items-end gap-1">
          <Tree crown="orange" className="w-[clamp(26px,3vw,44px)]" />
          <House className="w-[clamp(34px,4vw,58px)]" roof="#FF922B" />
          <Tree crown="yellow" className="w-[clamp(20px,2.4vw,34px)]" style={{ ["--dur" as string]: "6s" }} />
        </div>
        <div className="absolute bottom-[30%] left-[30%] hidden items-end gap-1 md:flex">
          <Fence className="w-16" posts={4} />
          <Mushroom className="w-5" />
          <Flower className="w-4" petal="#FFD43B" />
        </div>
        <div className="absolute bottom-[40%] right-[3%] flex items-end gap-1">
          <House className="w-[clamp(30px,3.4vw,50px)]" roof="#8BC34A" variant={1} wall="#FFF5E1" />
          <Tree crown="red" className="w-[clamp(22px,2.6vw,38px)]" />
          <Bush className="hidden w-12 md:block" />
        </div>
      </div>

      <Lightbox photos={heroPhotos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}

function OvalLeafPair() {
  return (
    <div aria-hidden className="pointer-events-none absolute -bottom-[4%] right-[6%] flex gap-1">
      <Leaf color="yellow" className="w-[clamp(16px,2vw,26px)] rotate-[18deg]" />
      <Leaf color="red" className="w-[clamp(13px,1.6vw,20px)] -rotate-12" />
    </div>
  );
}
