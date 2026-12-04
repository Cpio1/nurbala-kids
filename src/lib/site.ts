/**
 * Реальные данные детского сада «Нұрбала».
 * Ссылки, которых пока нет (Google Drive, карты 2GIS), оставлены пустыми строками —
 * пока поле пустое, сайт не показывает кнопку и не создаёт неработающую ссылку.
 */
export type Lang = "kk" | "ru";
export type L10n = Record<Lang, string>;

export type Address = {
  id: string;
  street: L10n;
  short: L10n;
  /** Ссылка на организацию / точку в 2GIS (например https://2gis.kz/...). Пусто — кнопки нет. */
  map2gis: string;
  /** Ссылка для встраивания карты 2GIS в iframe (виджет 2GIS). Пусто — показывается иллюстрация. */
  map2gisEmbed: string;
};

export const site = {
  name: { kk: "«Нұрбала» ЖШС", ru: "ТОО «Нұрбала»" } satisfies L10n,
  phone: "+7 707 141 07 41",
  phoneHref: "tel:+77071410741",
  whatsapp: "https://wa.me/77071410741",
  instagram: "https://www.instagram.com/sadik_nurbala/",
  instagramHandle: "@sadik_nurbala",
  schedule: "5/2",
  /** Облачное хранилище с документами детского сада (Облако Mail.ru). */
  documentsUrl: "https://cloud.mail.ru/public/dZR9/cxKn7FJq8",
  addresses: [
    {
      id: "shonanuly",
      street: { kk: "Т. Шонанұлы көшесі, 78", ru: "ул. Т. Шонанулы, 78" },
      short: { kk: "Шонанұлы, 78", ru: "Шонанулы, 78" },
      map2gis: "",
      map2gisEmbed: "",
    },
    {
      id: "auezov",
      street: { kk: "Әуезов көшесі, 15", ru: "ул. Ауэзова, 15" },
      short: { kk: "Әуезов, 15", ru: "Ауэзова, 15" },
      map2gis: "",
      map2gisEmbed: "",
    },
    {
      id: "aspandiyarov",
      street: { kk: "Аспандияров көшесі, 181", ru: "ул. Аспандиярова, 181" },
      short: { kk: "Аспандияров, 181", ru: "Аспандиярова, 181" },
      map2gis: "",
      map2gisEmbed: "",
    },
  ] satisfies Address[],
} as const;

export const SECTIONS = ["about", "groups", "food", "clubs", "gallery", "documents", "contacts"] as const;
export type SectionId = (typeof SECTIONS)[number];

/** Безопасная проверка ссылки: показываем только реальные http(s)-адреса. */
export const isUrl = (value: string) => /^https?:\/\/\S+$/i.test(value.trim());
