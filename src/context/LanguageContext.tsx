"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";

export type Lang = "en" | "mr";

/**
 * Bilingual helper.
 *  - In components:   const { t, b } = useLang();
 *                     t("English text", "मराठी मजकूर")     // inline pair
 *                     b(item.title)                        // data objects shaped { en, mr }
 *  Because both languages sit side-by-side, any edit to one is immediately
 *  visible next to its translation — nothing can be forgotten.
 */
interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (en: string, mr: string) => string;
  b: (v: { en: string; mr: string }) => string;
}

const KEY = "ashwini-lang";
const EVT = "ashwini-lang-change";
let fallback: Lang = "en";

const LanguageContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  toggle: () => {},
  t: (en) => en,
  b: (v) => v.en,
});

const getSnapshot = (): Lang => {
  try {
    const s = window.localStorage.getItem(KEY);
    return s === "mr" || s === "en" ? s : fallback;
  } catch {
    return fallback;
  }
};
const getServerSnapshot = (): Lang => "en";

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) cb();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(EVT, cb);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(EVT, cb);
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLang = useCallback((l: Lang) => {
    fallback = l;
    try {
      window.localStorage.setItem(KEY, l);
    } catch {
      /* storage blocked – keep in memory */
    }
    window.dispatchEvent(new Event(EVT));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value: Ctx = {
    lang,
    setLang,
    toggle: () => setLang(lang === "en" ? "mr" : "en"),
    t: (en, mr) => (lang === "mr" ? mr : en),
    b: (v) => (lang === "mr" ? v.mr : v.en),
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);
