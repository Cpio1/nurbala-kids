import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { DEFAULT_LANG, LANG_STORAGE_KEY, dict } from "@/i18n/dict";
import "./globals.css";

// Подмножество cyrillic-ext содержит казахские буквы Ә Ғ Қ Ң Ө Ұ Ү Һ І —
// поэтому они рисуются тем же шрифтом, той же толщины и размера, что и остальные буквы.
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const t = dict[DEFAULT_LANG];
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: t.meta.title,
  description: t.meta.description,
  applicationName: "Нұрбала",
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: ["ru_KZ"],
    siteName: "Нұрбала",
    title: t.meta.title,
    description: t.meta.description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: "#FFF5E1",
};

/**
 * Выполняется до отрисовки. Ничего не определяет автоматически:
 * если пользователь РАНЕЕ сам выбрал русский язык, страница ненадолго скрывается,
 * пока React применяет сохранённый выбор (без мигания казахского текста).
 */
const bootstrap = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem(${JSON.stringify(
  LANG_STORAGE_KEY,
)})==='ru'){d.lang='ru';d.classList.add('lang-pending');setTimeout(function(){d.classList.remove('lang-pending')},1500)}}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={DEFAULT_LANG}
      translate="no"
      className={`${nunito.variable} notranslate antialiased`}
      style={{ colorScheme: "light" }}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light only" />
        <meta name="supported-color-schemes" content="light" />
        <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
