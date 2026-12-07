"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Animated hospital logo:
 *  • soft ripple rings that pulse outward (a "heartbeat")
 *  • a dashed ring slowly rotating, with two orbiting dots
 *  • the logo gently breathes; a light sweep passes over it
 */
export function AnimatedLogo({ size = 56, className, still = false }: { size?: number; className?: string; still?: boolean }) {
  return (
    <span className={cn("relative inline-flex shrink-0 items-center justify-center", className)} style={{ width: size, height: size }}>
      {!still && (
        <>
          <span className="absolute inset-0 rounded-full bg-sage-400/30 animate-ripple" />
          <span className="absolute inset-0 rounded-full bg-blush-300/30 animate-ripple [animation-delay:1.3s]" />
        </>
      )}

      {/* rotating dashed ring */}
      <span className={cn("absolute -inset-1.5 rounded-full border border-dashed border-sage-400/70", !still && "animate-spin-slow")}>
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-blush-500 shadow-[0_0_10px_rgba(232,83,129,0.8)]" />
      </span>
      <span className={cn("absolute -inset-3 rounded-full border border-sage-300/40", !still && "animate-spin-rev")}>
        <span className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-sage-500" />
      </span>

      <motion.span
        className="relative block h-full w-full overflow-hidden rounded-full bg-white shadow-soft ring-2 ring-white"
        animate={still ? undefined : { scale: [1, 1.06, 1, 1.04, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image src="/images/logo.jpeg" alt="Ashwini Accident & Neuro Care Center logo" fill sizes={`${size}px`} className="object-contain p-0.5" priority />
        {!still && (
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/70 to-transparent animate-shine" />
        )}
      </motion.span>

    </span>
  );
}
