"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { site } from "@/lib/site";
import { Leaf, WhatsAppIcon } from "./decor/Art";

/** Плавающая кнопка WhatsApp в форме речевого облачка с осенним листочком. */
export function WhatsAppFloat() {
  const { t } = useLang();
  return (
    <motion.a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.wa.label}
      className="group fixed z-40 block h-[58px] w-[62px] sm:h-[66px] sm:w-[70px]"
      style={{ right: "max(12px, env(safe-area-inset-right))", bottom: "max(14px, calc(env(safe-area-inset-bottom) + 8px))" }}
      initial={{ opacity: 0, scale: 0.4, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.8 }}
      whileHover={{ scale: 1.08, rotate: -4 }}
      whileTap={{ scale: 0.92 }}
    >
      <span className="anim-bob absolute inset-0 block" style={{ ["--dur" as string]: "3.6s" }}>
        <svg viewBox="0 0 70 66" className="absolute inset-0 h-full w-full drop-shadow-[0_4px_0_#179C4A]" aria-hidden>
          <path
            d="M35 3c18 0 32 11 32 26S53 55 35 55c-4 0-8-.5-11-1.6L9 62l4-13C7 44 3 37 3 29 3 14 17 3 35 3Z"
            fill="#25D366"
            stroke="#fff"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
        <WhatsAppIcon className="absolute left-1/2 top-[44%] h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-white sm:h-8 sm:w-8" />
        <Leaf color="orange" className="anim-wiggle absolute -right-1 -top-2 w-5 rotate-[24deg] sm:w-6" />
      </span>
      <span
        className="pointer-events-none absolute bottom-full right-1 mb-2 hidden whitespace-nowrap bg-white px-3 py-1.5 text-sm font-extrabold text-brown-deep opacity-0 shadow-[0_3px_0_#FFD8A8] transition-opacity group-hover:opacity-100 md:block"
        style={{ borderRadius: "16px 18px 4px 18px" }}
      >
        {t.wa.bubble}
      </span>
    </motion.a>
  );
}
