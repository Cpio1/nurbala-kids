"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { useLang } from "@/i18n/LangProvider";
import { Apple, Basket, Carrot, Cup, Grapes, Leaf, O, OvalLeaf, Pear } from "../decor/Art";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";
import { maskStyle } from "../ui/shapes";

const FOODS = [Apple, Pear, Carrot, Grapes, Cup];
const RIMS = ["#FF922B", "#8BC34A", "#FFC933", "#F2703C", "#7CB342"];
// позиции тарелок по дуге над корзинкой (moving in arcs)
const ARC = [200, 235, 270, 305, 340].map((deg) => {
  const a = (deg * Math.PI) / 180;
  return { left: `${50 + 41 * Math.cos(a)}%`, top: `${86 + 74 * Math.sin(a)}%` };
});

const gingham: CSSProperties = {
  backgroundColor: "#FFF8EA",
  backgroundImage:
    "repeating-linear-gradient(0deg, rgba(255,146,43,.28) 0 22px, transparent 22px 44px), repeating-linear-gradient(90deg, rgba(255,146,43,.28) 0 22px, transparent 22px 44px)",
};

function Plate({ i, label, size }: { i: number; label: string; size: string }) {
  const Food = FOODS[i];
  return (
    <div className="flex flex-col items-center">
      <motion.div
        className="relative grid place-items-center rounded-full"
        style={{ width: size, height: size }}
        whileHover={{ y: [0, 3, -9, 0], scaleY: [1, 0.92, 1.06, 1], rotate: [0, -4, 3, 0], transition: { duration: 0.55 } }}
      >
        {/* тарелка: ободок + внутренний круг */}
        <span className="absolute inset-0 rounded-full bg-white shadow-[0_5px_0_rgba(121,85,72,0.2)]" style={{ border: `3px solid ${O}` }} />
        <span className="absolute inset-[13%] rounded-full" style={{ border: `3px dashed ${RIMS[i]}`, background: "#FFFDF6" }} />
        <Food className="relative w-[46%]" />
        {/* номер на листочке */}
        <span className="absolute -right-[6%] -top-[6%] grid h-[38%] w-[38%] place-items-center">
          <span className="absolute inset-0" style={{ ...maskStyle("leaf"), background: RIMS[i] }} />
          <span className="relative text-[clamp(0.8rem,0.6rem+0.5vw,1.05rem)] font-black text-white">{i + 1}</span>
        </span>
      </motion.div>
      <span className="mt-2 whitespace-nowrap text-[0.9rem] font-black text-brown-deep">{label}</span>
    </div>
  );
}

export function Food() {
  const { t } = useLang();
  return (
    <Section id="food" color="#FFF6CF" background="linear-gradient(180deg,#FFF6CF 0%,#FFF0B8 100%)" wave={2}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Apple className="absolute left-[4%] top-[18%] w-7 -rotate-12 opacity-80" />
        <OvalLeaf color="orange" className="absolute right-[5%] top-[12%] w-5 rotate-45" />
        <Leaf color="red" className="absolute bottom-[10%] left-[8%] hidden w-6 rotate-12 md:block" />
        <Pear className="absolute bottom-[14%] right-[5%] hidden w-7 rotate-12 opacity-80 md:block" />
      </div>

      <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6">
        <SectionTitle
          title={t.food.title}
          lead={t.food.lead}
          underline="#8BC34A"
          accent={<Apple className="w-full" />}
        />

        {/* ── десктоп: пикник, тарелки дугой над корзинкой ── */}
        <motion.div
          className="relative mx-auto mt-[clamp(28px,5svh,48px)] hidden h-[clamp(300px,46svh,400px)] max-w-[860px] md:block"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 110, damping: 16 }}
        >
          <div aria-hidden className="absolute inset-x-[4%] bottom-0 top-[34%] -rotate-2" style={{ ...maskStyle("blanket"), ...gingham }} />
          <Basket className="absolute bottom-[4%] left-1/2 w-[clamp(150px,21%,190px)] -translate-x-1/2" />
          <span className="absolute bottom-[3%] left-1/2 translate-x-[95%] rotate-[-4deg] bg-white px-3 py-1.5 text-sm font-black text-orange-deep shadow-[0_3px_0_#FFD8A8]" style={{ borderRadius: "18px 22px 16px 24px / 22px 16px 24px 18px" }}>
            {t.food.note}
          </span>
          {ARC.map((pos, i) => (
            <motion.div
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={pos}
              initial={{ opacity: 0, y: 40, scale: 0.6 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.15 + i * 0.09 }}
            >
              <Plate i={i} label={t.food.meals[i]} size="clamp(80px, 10.5vw, 114px)" />
            </motion.div>
          ))}
        </motion.div>

        {/* ── телефон: корзинка на одеяле, тарелки 3 + 2 ── */}
        <div className="relative mx-auto mt-6 max-w-[420px] md:hidden">
          <div className="relative mx-auto h-[130px] w-full">
            <div aria-hidden className="absolute inset-x-[6%] inset-y-[10%] -rotate-2" style={{ ...maskStyle("blanket"), ...gingham }} />
            <Basket className="absolute left-1/2 top-1/2 w-[150px] -translate-x-1/2 -translate-y-1/2" />
          </div>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-3">
            {t.food.meals.map((m, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 220, damping: 13, delay: i * 0.06 }}
              >
                <Plate i={i} label={m} size="clamp(74px, 23vw, 92px)" />
              </motion.li>
            ))}
          </ul>
          <p className="mx-auto mt-4 w-fit bg-white px-4 py-2 text-center text-sm font-black text-orange-deep shadow-[0_3px_0_#FFD8A8]" style={{ borderRadius: "18px 22px 16px 24px / 22px 16px 24px 18px" }}>
            {t.food.note}
          </p>
        </div>
      </div>
    </Section>
  );
}
