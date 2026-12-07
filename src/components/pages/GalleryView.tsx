"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { CtaSection } from "@/components/home/CtaSection";
import { useLang } from "@/context/LanguageContext";
import { gallery, galleryCategories, type GalleryCategory } from "@/data/gallery";
import { cn } from "@/lib/utils";

export function GalleryView() {
  const { t, b } = useLang();
  const [cat, setCat] = useState<GalleryCategory>("all");
  const [open, setOpen] = useState<number | null>(null);

  const items = cat === "all" ? gallery : gallery.filter((g) => g.category === cat);
  const current = open === null ? null : items[open];

  const count = items.length;
  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + count) % count)),
    [count]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  return (
    <>
      <PageHero
        eyebrow={t("Gallery", "गॅलरी")}
        title={t("Step inside Ashwini Neuro Care", "अश्विनी न्यूरो केअरमध्ये एक फेरफटका")}
        subtitle={t("Real photos of our Cath Lab, operation theatres, ICU, rooms and patient areas.", "आमची कॅथ लॅब, ऑपरेशन थिएटर, आयसीयू, रूम्स व रुग्णांसाठीच्या जागांचे प्रत्यक्ष फोटो.")}
        crumbs={[{ label: t("Gallery", "गॅलरी") }]}
      />

      <section className="section-y">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {galleryCategories.map((c) => (
              <button
                key={c.k}
                type="button"
                onClick={() => setCat(c.k)}
                className={cn(
                  "relative isolate rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                  cat === c.k ? "text-white" : "bg-white text-sage-800 shadow-sm hover:bg-sage-50"
                )}
              >
                {cat === c.k && <motion.span layoutId="gal-pill" className="absolute inset-0 -z-10 rounded-full bg-sage-600" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                {b(c.label)}
              </button>
            ))}
          </div>

          <motion.div layout className="grid auto-rows-[220px] grid-flow-dense gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:auto-rows-[250px]">
            <AnimatePresence mode="popLayout">
              {items.map((g, i) => (
                <motion.button
                  layout
                  key={g.src}
                  type="button"
                  onClick={() => setOpen(i)}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35 }}
                  className={cn(
                    "group relative overflow-hidden rounded-[1.75rem] bg-sage-100 text-left shadow-soft focus:outline-none focus-visible:ring-4 focus-visible:ring-sage-300",
                    g.tall && "row-span-2",
                    g.wide && "sm:col-span-2"
                  )}
                  aria-label={b(g.title)}
                >
                  <Image src={g.src} alt={`${b(g.title)} – Ashwini Neuro Care, Latur`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur transition group-hover:opacity-100"><Expand className="h-4 w-4" /></span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-display text-lg font-semibold text-white">{b(g.title)}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-white/80">{b(g.caption)}</p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog" aria-modal="true" aria-label={b(current.title)}
          >
            <button type="button" onClick={() => setOpen(null)} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label={t("Close", "बंद करा")}><X className="h-5 w-5" /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6" aria-label={t("Previous", "मागील")}><ChevronLeft className="h-6 w-6" /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6" aria-label={t("Next", "पुढील")}><ChevronRight className="h-6 w-6" /></button>
            <motion.figure key={current.src} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex max-h-full w-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <div className="relative h-[72vh] w-full">
                <Image src={current.src} alt={b(current.title)} fill sizes="90vw" className="object-contain" />
              </div>
              <figcaption className="mt-4 text-center text-white">
                <p className="font-display text-xl font-semibold">{b(current.title)}</p>
                <p className="text-sm text-white/75">{b(current.caption)}</p>
                <p className="mt-1 text-xs text-white/50">{(open ?? 0) + 1} / {items.length}</p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaSection />
    </>
  );
}
