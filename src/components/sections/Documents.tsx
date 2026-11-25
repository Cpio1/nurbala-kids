"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { asset, documentFiles } from "@/lib/media";
import { isUrl, site } from "@/lib/site";
import { Books, Folder, Leaf, O, OvalLeaf, Paper, Pencil, WhatsAppIcon } from "../decor/Art";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";
import { maskStyle } from "../ui/shapes";

const kb = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

/** Мультяшный школьный уголок: полка с книжками, карандаши, папка и листок. */
function Library() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[1.25] w-full max-w-[400px] [@media(min-width:1024px)_and_(max-height:800px)]:max-w-[330px]">
      {/* мягкое пятно-фон */}
      <div className="absolute inset-[4%]" style={{ ...maskStyle("blob2"), background: "#FFE0B8" }} />
      <div className="absolute inset-[14%_10%_22%_16%] opacity-60" style={{ ...maskStyle("cloud"), background: "#FFF5E1" }} />
      {/* полка */}
      <svg viewBox="0 0 300 40" className="absolute bottom-[16%] left-[6%] w-[88%]">
        <path d="M6 10h288l-8 18H14Z" fill="#A1734F" stroke={O} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M30 28v10M270 28v10" stroke={O} strokeWidth="5" strokeLinecap="round" />
      </svg>
      <Books className="absolute bottom-[25%] left-[10%] w-[42%]" />
      <motion.div className="absolute bottom-[26%] left-[52%] w-[30%]" animate={{ rotate: [-2, 2, -2] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
        <Folder className="w-full" />
      </motion.div>
      {/* стаканчик с карандашами */}
      <div className="absolute bottom-[25%] right-[3%] w-[14%]">
        <Pencil className="absolute bottom-[60%] left-[4%] w-[38%] -rotate-12" color="#FF922B" />
        <Pencil className="absolute bottom-[64%] left-[34%] w-[38%] rotate-[8deg]" color="#8BC34A" />
        <Pencil className="absolute bottom-[56%] left-[56%] w-[38%] rotate-[20deg]" color="#FFD43B" />
        <svg viewBox="0 0 40 46" className="relative w-full">
          <path d="M4 4h32l-3 40H7Z" fill="#79B9D9" stroke={O} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M8 16h24" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".6" />
        </svg>
      </div>
      <motion.div className="absolute left-[2%] top-[8%] w-[17%]" animate={{ y: [0, -6, 0], rotate: [-10, -4, -10] }} transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}>
        <Paper className="w-full" />
      </motion.div>
      <Leaf color="orange" className="anim-wiggle absolute right-[12%] top-[10%] w-[10%]" />
      <OvalLeaf color="green" className="absolute bottom-[6%] left-[14%] w-[6%] rotate-[60deg]" />
    </div>
  );
}

export function Documents() {
  const { t } = useLang();
  const hasLink = isUrl(site.documentsUrl);
  const files = documentFiles;
  const empty = !hasLink && files.length === 0;

  return (
    <Section id="documents" color="#FFF5E1" background="linear-gradient(180deg,#FFF5E1 0%,#FFEFD2 100%)" wave={2} fit={false}>
      <div className="mx-auto grid w-full max-w-[1080px] items-center gap-6 px-4 sm:px-6 md:grid-cols-[0.9fr_1.1fr] md:gap-10">
        <Reveal className="order-2 md:order-1">
          <Library />
        </Reveal>

        <Reveal className="relative order-1 md:order-2" delay={0.1}>
          {/* «лист бумаги» с волнистыми краями */}
          <div aria-hidden className="absolute inset-0 -z-10 translate-x-2 translate-y-2" style={{ ...maskStyle("paper"), background: "#FFD8A8" }} />
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{
              ...maskStyle("paper"),
              backgroundColor: "#FFFFFF",
              // поле тетради слева (линия не пересекает текст)
              backgroundImage: "linear-gradient(90deg, transparent 0 14px, rgba(255,146,43,.35) 14px 16px, transparent 16px)",
            }}
          />
          <div className="px-[clamp(22px,4vw,44px)] py-[clamp(22px,4svh,40px)]">
            <SectionTitle
              title={t.documents.title}
              lead={t.documents.lead}
              align="left"
              underline="#FF922B"
              accent={<Folder className="w-full" />}
            />

            {hasLink && (
              <a href={site.documentsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-orange mt-5">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
                </svg>
                {t.documents.open}
              </a>
            )}

            {files.length > 0 && (
              <ul className="mt-5 space-y-2">
                {files.map((f) => (
                  <li key={f.src}>
                    <a
                      href={asset(f.src)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-3 font-extrabold text-brown-deep hover:text-orange-deep"
                    >
                      <Paper className="w-7 shrink-0 transition-transform group-hover:-rotate-6" />
                      <span className="break-all">{decodeURIComponent(f.name)}</span>
                      <span className="shrink-0 text-sm font-bold text-brown/70">{kb(f.size)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}

            {empty && (
              <div className="mt-5 flex flex-col items-start gap-3">
                <p className="relative pl-7 font-black text-brown-deep">
                  <OvalLeaf color="orange" className="absolute left-0 top-0.5 w-4 rotate-[30deg]" />
                  {t.documents.empty}
                </p>
                <p className="font-semibold text-brown">{t.documents.emptyHint}</p>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                  <WhatsAppIcon className="h-5 w-5" /> {t.contacts.write}
                </a>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
