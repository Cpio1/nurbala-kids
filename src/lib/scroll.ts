/**
 * Точная прокрутка к началу раздела с учётом фактической высоты шапки
 * (scroll-padding-top у html = var(--hh)). Хэш в адресной строке обновляется без «прыжка».
 */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (id === "home") window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  const url = id === "home" ? window.location.pathname + window.location.search : `#${id}`;
  history.replaceState(null, "", url);
}

/** Обработчик для ссылок вида href="#id" */
export function onAnchorClick(e: React.MouseEvent<HTMLAnchorElement>, id: string, after?: () => void) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  after?.();
  // ждём кадр, чтобы закрылось мобильное меню и снялась блокировка прокрутки
  requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(id)));
}
