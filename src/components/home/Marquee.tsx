"use client";

import { Icon } from "@/components/ui/Icon";
import { facilities } from "@/data/facilities";
import { useLang } from "@/context/LanguageContext";

export function Marquee() {
  const { b } = useLang();
  const items = [...facilities, ...facilities];
  return (
    <section aria-label="Facilities" className="relative overflow-hidden border-y border-sage-100 bg-white py-4">
      <div className="absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
      <div className="absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
        {items.map((f, i) => (
          <span key={i} className="flex items-center gap-2 whitespace-nowrap rounded-full border border-sage-100 bg-sage-50 px-4 py-2 text-sm font-medium text-sage-800">
            <Icon name={f.icon} className="h-4 w-4 text-blush-500" /> {b(f.title)}
          </span>
        ))}
      </div>
    </section>
  );
}
