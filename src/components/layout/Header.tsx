"use client";

import Link from "@/components/ui/LocalLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, ChevronDown, ChevronRight, Menu, X, Siren } from "lucide-react";
import { AnimatedLogo } from "@/components/ui/AnimatedLogo";
import { LanguageToggle } from "./LanguageToggle";
import { navItems } from "@/data/navigation";
import { useLang } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { stripLang } from "@/lib/i18n";

export function Header() {
  const { t, b } = useLang();
  const fullPath = usePathname() || "/";
  const pathname = stripLang(fullPath);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // close menus when the route changes (state reset during render, no effect needed)
  const [lastPath, setLastPath] = useState(fullPath);
  if (lastPath !== fullPath) {
    setLastPath(fullPath);
    setOpen(false);
    setHover(null);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isHome = pathname === "/";
  const clear = isHome && !scrolled && !open; // transparent over the hero video
  const [pill, setPill] = useState<string | null>(null);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-500",
        isHome && "-mb-[76px]",
        clear ? "bg-gradient-to-b from-black/45 via-black/15 to-transparent" : scrolled || !isHome ? "bg-white/90 shadow-[0_8px_30px_-12px_rgba(28,66,63,0.18)] backdrop-blur-xl" : "bg-white/85 backdrop-blur-xl"
      )}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Ashwini Accident & Neuro Care Center – Home">
          <AnimatedLogo size={48} />
          <span className="flex flex-col leading-tight">
            <span className={cn("font-display whitespace-nowrap text-xl font-bold transition-colors duration-300 sm:text-[22px] 2xl:text-2xl", clear ? "text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.5)]" : "text-sage-800")}>
              {t("Ashwini", "अश्विनी")} <span className={clear ? "text-blush-300" : "text-blush-500"}>{t("Neuro Care", "न्यूरो केअर")}</span>
            </span>
            <span className={cn("hidden whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 2xl:block", clear ? "text-sage-100" : "text-sage-600")}>
              {t("Accident & Neuro Care Center · Latur", "ॲक्सिडेंट अँड न्यूरो केअर सेंटर · लातूर")}
            </span>
          </span>
        </Link>

        {/* desktop nav – a single soft "tray" so the links read as one clean group */}
        <nav
          className={cn(
            "hidden items-center gap-0.5 rounded-full border p-1 transition-colors duration-500 xl:flex",
            clear ? "border-white/25 bg-white/10 backdrop-blur-md" : "border-sage-100 bg-sage-50/70"
          )}
          aria-label="Main"
          onMouseLeave={() => setPill(null)}
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <div key={item.href} className="relative" onMouseEnter={() => { setPill(item.href); if (item.children) setHover(item.href); }} onMouseLeave={() => setHover(null)}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative z-0 flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-[7px] text-[13.5px] font-semibold tracking-[0.01em] transition-colors duration-300 2xl:px-3.5",
                    clear
                      ? active ? "text-ink-900" : "text-white/90 hover:text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]"
                      : active ? "text-white" : "text-ink-700 hover:text-sage-800"
                  )}
                >
                  {active && (
                    <motion.span layoutId="nav-active" className={cn("absolute inset-0 -z-10 rounded-full", clear ? "bg-white shadow-md" : "bg-sage-600 shadow-[0_6px_16px_-6px_rgba(40,124,115,0.7)]")} transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  )}
                  {!active && pill === item.href && (
                    <motion.span layoutId="nav-hover" className={cn("absolute inset-0 -z-10 rounded-full", clear ? "bg-white/20" : "bg-white shadow-sm")} transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  )}
                  {b(item.label)}
                  {item.children && <ChevronDown className={cn("h-3.5 w-3.5 opacity-70 transition-transform", hover === item.href && "rotate-180")} />}
                </Link>
                <AnimatePresence>
                  {item.children && hover === item.href && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3"
                    >
                      <div className="overflow-hidden rounded-3xl border border-sage-100 bg-white/95 p-2 shadow-lift backdrop-blur-xl">
                        <p className="px-3 pb-1.5 pt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-sage-500">{b(item.label)}</p>
                        {item.children.map((c) => (
                          <Link key={c.href} href={c.href} className="group/item flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-ink-800 transition hover:bg-sage-50 hover:text-sage-800">
                            <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-xl", c.emergency ? "bg-alert-50 text-alert-500" : "bg-sage-100 text-sage-600")}>
                              {c.emergency ? <Siren className="h-3.5 w-3.5" /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                            </span>
                            <span className="flex-1">{b(c.label)}</span>
                            <ChevronRight className="h-4 w-4 -translate-x-1 text-sage-400 opacity-0 transition group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                          </Link>
                        ))}
                        <Link href={item.href} className="mt-1 flex items-center justify-center gap-1 rounded-2xl bg-sage-50 px-3 py-2 text-xs font-semibold text-sage-700 hover:bg-sage-100">
                          {t("View all", "सर्व पाहा")} <ChevronRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle glass={clear} />
          <Link href="/contact#appointment" className="btn-blush hidden shrink-0 whitespace-nowrap !px-4 !py-2.5 !text-[13.5px] shadow-[0_8px_24px_-6px_rgba(232,83,129,0.6)] xl:inline-flex">
            <CalendarCheck className="h-4 w-4" /> {t("Book Appointment", "अपॉइंटमेंट घ्या")}
          </Link>
          <button type="button" onClick={() => setOpen(true)} className={cn("flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-colors xl:hidden", clear ? "border-white/40 bg-white/15 text-white" : "border-sage-200 bg-white text-sage-800")} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      {!clear && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sage-200 to-transparent" aria-hidden />}

      {/* mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-ink-950/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside
              className="fixed right-0 top-0 z-50 flex h-dvh w-[88%] max-w-sm flex-col bg-cream shadow-lift"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              <div className="flex items-center justify-between border-b border-sage-100 p-4">
                <LanguageToggle variant="full" />
                <button onClick={() => setOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm" aria-label="Close menu"><X className="h-5 w-5" /></button>
              </div>
              <nav className="flex-1 overflow-y-auto p-3" aria-label="Mobile">
                {navItems.map((item) => (
                  <div key={item.href} className="border-b border-sage-100/70">
                    <div className="flex items-center">
                      <Link href={item.href} className={cn("flex-1 px-3 py-3.5 text-base font-semibold", isActive(item.href) ? "text-sage-700" : "text-ink-800")}>{b(item.label)}</Link>
                      {item.children && (
                        <button onClick={() => setMobileSub(mobileSub === item.href ? null : item.href)} className="p-3" aria-label="Toggle submenu">
                          <ChevronDown className={cn("h-5 w-5 transition-transform", mobileSub === item.href && "rotate-180")} />
                        </button>
                      )}
                    </div>
                    <AnimatePresence initial={false}>
                      {item.children && mobileSub === item.href && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          <div className="mb-2 ml-3 border-l-2 border-sage-200 pl-3">
                            {item.children.map((c) => (
                              <Link key={c.href} href={c.href} className="block py-2 text-sm text-ink-700">{b(c.label)}</Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </nav>
              <div className="p-4">
                <Link href="/contact#appointment" className="btn-blush w-full"><CalendarCheck className="h-4 w-4" /> {t("Book Appointment", "अपॉइंटमेंट घ्या")}</Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}