"use client";

import { type ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { LanguageProvider } from "@/context/LanguageContext";
import { TopBar } from "./TopBar";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";
import { MobileActionBar } from "./MobileActionBar";
import { usePathname } from "next/navigation";
import { langFromPath } from "@/lib/i18n";

function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX }} className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-sage-400 via-blush-400 to-sage-600" />;
}

export function Shell({ children }: { children: ReactNode }) {
  const lang = langFromPath(usePathname());
  return (
    <LanguageProvider>
      {/* lang on the wrapper so the server HTML of /mr pages is marked as Marathi */}
      <div lang={lang} className="pb-[calc(56px+env(safe-area-inset-bottom))] md:pb-0">
        <Progress />
        <TopBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <MobileActionBar />
      </div>
    </LanguageProvider>
  );
}
