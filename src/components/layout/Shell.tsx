"use client";

import { type ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { LanguageProvider } from "@/context/LanguageContext";
import { TopBar } from "./TopBar";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";

function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX }} className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-sage-400 via-blush-400 to-sage-600" />;
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <Progress />
      <TopBar />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <FloatingActions />
    </LanguageProvider>
  );
}
