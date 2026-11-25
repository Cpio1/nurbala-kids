"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type KeyboardEvent } from "react";
import { useLang } from "@/i18n/LangProvider";
import { isUrl, site } from "@/lib/site";
import { Bush, ClockIcon, Cloud, Flower, House, InstagramIcon, Leaf, Mushroom, O, PhoneIcon, PinIcon, Tree, WhatsAppIcon } from "../decor/Art";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";
import { maskStyle } from "../ui/shapes";

const HOUSE_LOOK = [
  { roof: "#FF922B", wall: "#FFE8BF", door: "#8BC34A", variant: 0 as const, tint: "#FFE0B8" },
  { roof: "#FFC933", wall: "#FFF5E1", door: "#FF922B", variant: 2 as const, tint: "#FFF0A8" },
  { roof: "#7CB342", wall: "#FFF5E1", door: "#FFD43B", variant: 1 as const, tint: "#DDEFC6" },
];

/** Мультяшная карта-заглушка: показывается, пока не добавлена подтверждённая ссылка на карту 2GIS. */
function MapPlaceholder({ index, label }: { index: number; label: string }) {
  const look = HOUSE_LOOK[index];
  return (
    <div className="relative h-full w-full" style={{ background: "#E8F3D6" }}>
      <svg aria-hidden viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <path d="M-10 70C80 60 140 120 220 110s140-60 200-50" stroke="#FFFFFF" strokeWidth="22" fill="none" strokeLinecap="round" />
        <path d="M120-10c10 80-20 150 10 280" stroke="#FFFFFF" strokeWidth="18" fill="none" strokeLinecap="round" />
        <path d="M-10 200c100-30 200 10 420-30" stroke="#FFFFFF" strokeWidth="16" fill="none" strokeLinecap="round" />
        <path d="M-10 70C80 60 140 120 220 110s140-60 200-50M120-10c10 80-20 150 10 280M-10 200c100-30 200 10 420-30" stroke="#FFD8A8" strokeWidth="2.5" strokeDasharray="8 10" fill="none" />
        <circle cx="320" cy="200" r="34" fill="#BFE3F2" />
        <circle cx="50" cy="130" r="16" fill="#A9D373" />
        <circle cx="300" cy="40" r="20" fill="#A9D373" />
      </svg>
      <Tree crown="orange" className="absolute left-[8%] top-[10%] w-[9%]" sway={false} />
      <Tree crown="green" className="absolute right-[10%] top-[44%] w-[8%]" sway={false} />
      <Bush className="absolute bottom-[8%] left-[40%] w-[12%]" />
      <div className="absolute left-1/2 top-[42%] w-[22%] -translate-x-1/2 -translate-y-1/2">
        <House className="w-full" roof={look.roof} wall={look.wall} door={look.door} variant={look.variant} />
        <motion.div
          key={index}
          className="absolute -top-[46%] left-1/2 w-[46%] -translate-x-1/2 text-orange-deep"
          initial={{ y: -30, opacity: 0, scaleY: 1.3 }}
          animate={{ y: 0, opacity: 1, scaleY: 1 }}
          transition={{ type: "spring", stiffness: 380, damping: 12 }}
        >
          <PinIcon className="w-full drop-shadow-[0_3px_0_rgba(121,85,72,0.25)]" />
        </motion.div>
      </div>
      <p className="absolute inset-x-0 bottom-[7%] mx-auto w-fit bg-white/90 px-4 py-1.5 text-sm font-black text-brown-deep" style={{ borderRadius: "16px 20px 14px 22px / 20px 14px 22px 16px" }}>
        {label}
      </p>
    </div>
  );
}

export function Contacts() {
  const { t, lang } = useLang();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const addr = site.addresses[active];
  const embed = isUrl(addr.map2gisEmbed) ? addr.map2gisEmbed : "";
  const link = isUrl(addr.map2gis) ? addr.map2gis : "";

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = site.addresses.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (active + 1) % n;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  const rows = [
    { icon: <PinIcon className="h-5 w-5" />, color: "#FF922B", label: t.contacts.address, value: addr.street[lang] },
    { icon: <PhoneIcon className="h-5 w-5" />, color: "#8BC34A", label: t.contacts.phone, value: site.phone, href: site.phoneHref },
    { icon: <WhatsAppIcon className="h-5 w-5" />, color: "#25D366", label: t.contacts.whatsapp, value: site.phone, href: site.whatsapp, ext: true },
    { icon: <InstagramIcon className="h-5 w-5" />, color: "#F2703C", label: t.contacts.instagram, value: site.instagramHandle, href: site.instagram, ext: true },
    { icon: <ClockIcon className="h-5 w-5" />, color: "#FFC933", label: t.contacts.schedule, value: site.schedule },
  ];

  return (
    <Section id="contacts" color="#E3F4FB" background="linear-gradient(180deg,#E3F4FB 0%,#FFF6DA 62%,#FFF0CC 100%)" wave={0} className="pb-[clamp(40px,7svh,80px)]">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Cloud className="anim-cloud absolute left-[4%] top-[5%] w-[clamp(54px,6vw,96px)]" />
        <Cloud className="anim-cloud absolute right-[6%] top-[8%] w-[clamp(40px,4.4vw,70px)]" style={{ ["--dur" as string]: "23s", ["--drift" as string]: "-22px" }} />
        <Mushroom className="absolute bottom-4 left-[3%] hidden w-6 md:block" />
        <Flower className="absolute bottom-4 left-[6%] hidden w-4 md:block" petal="#FFD43B" />
        <Leaf color="orange" className="absolute right-[3%] top-[46%] hidden w-5 rotate-45 lg:block" />
      </div>

      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <SectionTitle
          title={t.contacts.title}
          lead={t.contacts.lead}
          underline="#8BC34A"
          accent={<PinIcon className="w-full text-orange" />}
        />

        <div className="mt-[clamp(16px,3.5svh,36px)] grid items-start gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          <div>
            {/* ── домики-адреса (вкладки) ── */}
            <div role="tablist" aria-label={t.contacts.choose} className="relative grid grid-cols-3 items-end gap-2 sm:gap-4">
              <svg aria-hidden viewBox="0 0 600 30" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-5 w-full">
                <path d="M0 18C120 6 240 4 300 12s200 14 300 2v16H0Z" fill="#A9D373" />
                <path d="M20 22c140-10 280-10 560-4" stroke="#E9C38F" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" fill="none" />
              </svg>
              {site.addresses.map((a, i) => {
                const look = HOUSE_LOOK[i];
                const on = i === active;
                return (
                  <button
                    key={a.id}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    role="tab"
                    id={`addr-tab-${a.id}`}
                    aria-selected={on}
                    aria-controls="addr-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={onKey}
                    className="group relative flex flex-col items-center pb-4 text-center"
                  >
                    <motion.span
                      className="relative block w-[clamp(64px,20vw,112px)] lg:w-[clamp(84px,min(8vw,15svh),118px)]"
                      animate={on ? { y: -6, scale: 1.08 } : { y: 0, scale: 0.94 }}
                      whileHover={{ y: [null, -10, -4] }}
                      transition={{ type: "spring", stiffness: 320, damping: 14 }}
                    >
                      {on && (
                        <span aria-hidden className="absolute -inset-[14%] -z-10" style={{ ...maskStyle("sun"), background: "#FFD43B", opacity: 0.55 }} />
                      )}
                      <House className="w-full" roof={look.roof} wall={look.wall} door={on ? "#FFD43B" : look.door} variant={look.variant} />
                    </motion.span>
                    <span
                      className={`relative z-10 mt-1 px-2 py-1 text-[clamp(0.78rem,0.7rem+0.4vw,0.98rem)] font-black leading-tight transition-colors ${
                        on ? "text-white" : "text-brown-deep"
                      }`}
                    >
                      <span
                        aria-hidden
                        className="absolute inset-0 -z-10 transition-colors"
                        style={{ background: on ? look.roof : "#FFFFFFCC", borderRadius: "14px 18px 12px 20px / 18px 12px 20px 14px" }}
                      />
                      {a.short[lang]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* ── контактная информация выбранного адреса ── */}
            <div
              id="addr-panel"
              role="tabpanel"
              aria-labelledby={`addr-tab-${addr.id}`}
              className="relative mt-5 px-[clamp(18px,3vw,32px)] py-[clamp(16px,2.6svh,26px)]"
            >
              <span aria-hidden className="absolute inset-0 -z-10 translate-x-1.5 translate-y-2" style={{ ...maskStyle("soft"), background: HOUSE_LOOK[active].tint }} />
              <span aria-hidden className="absolute inset-0 -z-10" style={{ ...maskStyle("soft"), background: "#FFFFFF" }} />
              <AnimatePresence mode="wait" initial={false}>
                <motion.ul
                  key={addr.id + lang}
                  className="grid gap-x-5 gap-y-2.5 sm:grid-cols-2"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  {rows.map((r, i) => {
                    const body = (
                      <>
                        <span className="relative grid h-10 w-10 shrink-0 place-items-center text-white">
                          <span aria-hidden className="absolute inset-0" style={{ ...maskStyle((["drop", "flower", "blob", "egg", "sun"] as const)[i]), background: r.color }} />
                          <span className="relative">{r.icon}</span>
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[0.78rem] font-extrabold uppercase tracking-wide text-brown/70">{r.label}</span>
                          <span className="block break-words text-[1rem] font-black leading-tight text-brown-deep">{r.value}</span>
                        </span>
                      </>
                    );
                    return (
                      <li key={i} className={i === 0 ? "sm:col-span-2" : ""}>
                        {r.href ? (
                          <a
                            href={r.href}
                            {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="flex min-h-11 items-center gap-3 transition-transform hover:translate-x-1"
                          >
                            {body}
                          </a>
                        ) : (
                          <div className="flex min-h-11 items-center gap-3">{body}</div>
                        )}
                      </li>
                    );
                  })}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>

          {/* ── карта выбранного адреса ── */}
          <Reveal className="relative">
            <div className="relative mx-auto aspect-[1.35] w-full max-w-[520px] lg:aspect-auto lg:h-[min(46svh,400px)] [@media(min-width:1024px)_and_(max-height:800px)]:h-[min(42svh,330px)]">
              <span aria-hidden className="absolute inset-0 translate-x-2 translate-y-2.5" style={{ ...maskStyle("blob2"), background: "#8BC34A" }} />
              <div className="absolute inset-0" style={maskStyle("blob2")}>
                {embed ? (
                  <iframe
                    key={embed}
                    src={embed}
                    title={`2GIS — ${addr.street[lang]}`}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <MapPlaceholder index={active} label={t.contacts.mapSoon} />
                )}
              </div>
            </div>
            {link && (
              <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-orange absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <PinIcon className="h-5 w-5" /> {t.contacts.open2gis}
              </a>
            )}
            <svg aria-hidden viewBox="0 0 40 40" className="absolute -right-1 -top-2 w-8">
              <path d="M20 3l4.6 9.6 10.4 1.3-7.6 7.2 2 10.4L20 26.4l-9.4 5.1 2-10.4L5 13.9l10.4-1.3Z" fill="#FFD43B" stroke={O} strokeWidth="2.4" strokeLinejoin="round" />
            </svg>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
