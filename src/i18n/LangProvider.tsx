"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { Lang } from "@/lib/site";
import { DEFAULT_LANG, LANG_STORAGE_KEY, dict, type Dict } from "./dict";

type Ctx = { lang: Lang; t: Dict; setLang: (lang: Lang) => void };
const LangContext = createContext<Ctx | null>(null);

/**
 * Язык меняется ТОЛЬКО вручную — кнопками ҚАЗ / РУС.
 * Язык браузера, системы, геолокация и IP не используются.
 * По умолчанию — казахский; выбранный вручную язык хранится в localStorage.
 */
export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  // Восстанавливаем только тот язык, который пользователь сам выбрал ранее
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(LANG_STORAGE_KEY);
    } catch {
      /* хранилище недоступно (приватный режим) — остаётся язык по умолчанию */
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- однократное чтение сохранённого выбора после гидратации
    if (saved === "ru" || saved === "kk") setLangState(saved);
    document.documentElement.classList.remove("lang-pending");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dict[lang].meta.title;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(() => ({ lang, t: dict[lang], setLang }), [lang, setLang]);
  return (
    <LangContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
