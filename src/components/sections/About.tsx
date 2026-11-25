"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { aboutPhoto } from "@/lib/media";
import { Ball, Bush, Cloud, Flower, Leaf, Mushroom, O, Tree } from "../decor/Art";
import { PlayScene } from "../decor/Scenes";
import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";
import { Shape, ShapeFrame } from "../ui/ShapeFrame";
import type { ShapeName } from "../ui/shapes";

/** Маленькие значки направлений развития */
function PointIcon({ i }: { i: number }) {
  const common = { viewBox: "0 0 32 32", className: "relative h-[58%] w-[58%]", "aria-hidden": true } as const;
  switch (i) {
    case 0:
      return (
        <svg {...common}>
          <text x="16" y="23" textAnchor="middle" fontSize="20" fontWeight="900" fill="#fff" style={{ fontFamily: "var(--font-nunito), sans-serif" }}>
            Ә
          </text>
        </svg>
      );
    case 1:
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="10" fill="#fff" />
          <path d="M7 15c6 3 12 3 18 0M16 6c-4 6-4 14 0 20" stroke="#FF922B" strokeWidth="2.6" fill="none" />
        </svg>
      );
    case 2:
      return (
        <svg {...common}>
          <path d="M12 24V9l12-3v15" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinejoin="round" />
          <circle cx="9" cy="24" r="3.6" fill="#fff" />
          <circle cx="21" cy="21" r="3.6" fill="#fff" />
        </svg>
      );
    case 3:
      return (
        <svg {...common}>
          <circle cx="16" cy="10" r="4.6" fill="#fff" />
          <path d="M11 26c0-5 2-9 5-11 3 2 5 6 5 11Z" fill="#fff" />
          <rect x="9" y="25" width="14" height="3.4" rx="1.7" fill="#fff" />
        </svg>
      );
    case 4:
      return (
        <svg {...common}>
          <path d="M16 26s-10-6-10-13c0-4 3-6 6-6 2 0 3 1 4 3 1-2 2-3 4-3 3 0 6 2 6 6 0 7-10 13-10 13Z" fill="#fff" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M16 4l3.4 7.2 7.6.9-5.6 5.2 1.5 7.7L16 21.3 9.1 25l1.5-7.7L5 12.1l7.6-.9Z" fill="#fff" strokeLinejoin="round" />
        </svg>
      );
  }
}

const ICON_SHAPES: { shape: ShapeName; color: string }[] = [
  { shape: "flower", color: "#FF922B" },
  { shape: "sun", color: "#FFC933" },
  { shape: "blob", color: "#8BC34A" },
  { shape: "drop", color: "#F2703C" },
  { shape: "egg", color: "#FF922B" },
  { shape: "star", color: "#8BC34A" },
];

export function About() {
  const { t } = useLang();
  return (
    <Section id="about" color="#ECF6DC" background="linear-gradient(180deg,#ECF6DC 0%,#F4FAE8 70%,#FFF5E1 100%)" wave={0}>
      {/* фон: облака, деревья по краям */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Cloud className="anim-cloud absolute right-[6%] top-[6%] w-[clamp(56px,6vw,96px)]" />
        <Cloud className="anim-cloud absolute left-[44%] top-[3%] hidden w-16 lg:block" tint="#F7FBEF" style={{ ["--dur" as string]: "26s" }} />
        <Tree crown="green" className="absolute bottom-3 right-[2%] hidden w-[clamp(40px,4vw,64px)] md:block" />
        <Mushroom className="absolute bottom-3 right-[7%] hidden w-6 md:block" />
        <Flower className="absolute bottom-3 left-[3%] w-5" petal="#FF922B" />
        <Flower className="absolute bottom-3 left-[6%] w-4" petal="#FFD43B" />
      </div>

      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        {/* ── площадка с фото ── */}
        <Reveal className="relative order-2 mx-auto w-full max-w-[400px] lg:order-1 lg:max-w-[460px]">
          <div className="relative mx-auto aspect-[0.92] w-[82%] lg:w-[min(86%,calc(58svh*0.92))] [@media(min-width:1024px)_and_(max-height:800px)]:w-[min(80%,calc(52svh*0.92))]">
            <ShapeFrame shape="arch" frame="#FFFFFF" shadow="#FF922B" inset={8} offset={[-10, 10]} className="h-full w-full">
              {aboutPhoto ? <Photo photo={aboutPhoto} alt={t.about.photoAlt} /> : <PlayScene />}
            </ShapeFrame>
            {/* маленькие облака и волна вокруг фото */}
            <Cloud className="anim-cloud absolute -left-[12%] top-[6%] w-[30%]" style={{ ["--drift" as string]: "14px" }} />
            <svg aria-hidden viewBox="0 0 120 30" className="absolute -right-[8%] top-[24%] w-[26%]">
              <path d="M4 16c10-10 18-10 28 0s18 10 28 0 18-10 28 0 18 10 28 0" stroke="#8BC34A" strokeWidth="5" fill="none" strokeLinecap="round" />
            </svg>
            <Leaf color="red" className="anim-wiggle absolute -right-[4%] top-[2%] w-[10%] rotate-12" />
          </div>
          {/* детская площадка у основания */}
          <div aria-hidden className="pointer-events-none absolute -bottom-3 left-0 flex w-full items-end justify-between px-1">
            <Bush className="w-[22%]" color="#9CCC65" />
            <Ball className="anim-bob mb-1 w-[10%]" style={{ ["--dur" as string]: "2.6s" }} />
            <span className="flex w-[24%] items-end gap-1">
              <Mushroom className="w-[34%]" />
              <Flower className="w-[22%]" petal="#FFD43B" />
              <Flower className="w-[18%]" petal="#FF922B" />
            </span>
          </div>
        </Reveal>

        {/* ── текст ── */}
        <div className="order-1 lg:order-2">
          <SectionTitle
            title={t.about.title}
            lead={t.about.lead}
            align="left"
            underline="#8BC34A"
            accent={<Leaf color="orange" className="w-full rotate-[-14deg]" />}
            className="max-lg:mx-auto max-lg:text-center"
          />
          {/* направления развития — список вдоль извилистой дорожки, без карточек */}
          <ul className="relative mt-6 grid gap-x-6 gap-y-3.5 sm:grid-cols-2 lg:mt-7 [@media(min-width:1024px)_and_(max-height:800px)]:mt-5 [@media(min-width:1024px)_and_(max-height:800px)]:gap-y-2.5">
            {t.about.points.map((p, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: i % 2 ? 18 : -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ type: "spring", stiffness: 160, damping: 16, delay: 0.06 * i }}
              >
                <motion.span
                  className="relative grid h-12 w-12 shrink-0 place-items-center"
                  whileHover={{ rotate: [0, -12, 10, 0], scale: [1, 0.92, 1.1, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  <Shape shape={ICON_SHAPES[i].shape} color={ICON_SHAPES[i].color} className="inset-0" />
                  <PointIcon i={i} />
                </motion.span>
                <span>
                  <span className="block text-[1.05rem] font-black leading-tight text-brown-deep">{p.title}</span>
                  <span className="mt-0.5 block text-[0.94rem] font-semibold leading-snug" style={{ color: O }}>
                    {p.text}
                  </span>
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
