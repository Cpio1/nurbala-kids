"use client";

import { useLang } from "@/i18n/LangProvider";
import { SECTIONS, site } from "@/lib/site";
import { onAnchorClick } from "@/lib/scroll";
import { Fence, Flower, House, InstagramIcon, Leaf, Mushroom, PhoneIcon, Tree, WaveTop, WhatsAppIcon } from "./decor/Art";

export function Footer() {
  const { t, lang } = useLang();
  return (
    <footer className="relative bg-brown pb-24 pt-10 text-cream sm:pb-10">
      <WaveTop color="#795548" variant={1} />
      {/* маленький городок над подвалом */}
      <div aria-hidden className="pointer-events-none absolute -top-[52px] left-[4%] hidden items-end gap-1 md:flex">
        <Tree crown="yellow" className="w-9" />
        <House className="w-12" roof="#8BC34A" variant={1} />
        <Mushroom className="w-5" />
      </div>
      <div aria-hidden className="pointer-events-none absolute -top-[40px] right-[8%] hidden items-end gap-1 md:flex">
        <Fence className="w-20" posts={4} />
        <Flower className="w-5" />
      </div>
      <div className="mx-auto grid max-w-[1200px] gap-8 px-4 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2 text-2xl font-black">
            Нұрбала <Leaf color="orange" className="w-5" />
          </p>
          <p className="mt-1 font-bold text-cream/80">{site.name[lang]}</p>
          <p className="mt-3 max-w-xs text-sm font-semibold text-cream/70">{t.hero.subtitle}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[0.95rem] font-bold">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => onAnchorClick(e, id)} className="inline-flex min-h-8 items-center hover:text-yellow">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2 text-[0.95rem] font-bold">
          <li>
            <a href={site.phoneHref} className="inline-flex min-h-9 items-center gap-2 hover:text-yellow">
              <PhoneIcon className="h-5 w-5 text-yellow" /> {site.phone}
            </a>
          </li>
          <li>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-2 hover:text-yellow">
              <WhatsAppIcon className="h-5 w-5 text-[#7CE3A1]" /> WhatsApp
            </a>
          </li>
          <li>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-2 hover:text-yellow">
              <InstagramIcon className="h-5 w-5 text-orange-soft" /> {site.instagramHandle}
            </a>
          </li>
        </ul>
      </div>
      <p className="mx-auto mt-8 max-w-[1200px] px-4 text-sm font-semibold text-cream/60 sm:px-6">
        © {new Date().getFullYear()} {site.name[lang]}. {t.footer.rights}.
      </p>
    </footer>
  );
}
