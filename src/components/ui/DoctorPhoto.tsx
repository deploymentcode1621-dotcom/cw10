"use client";

import Image from "next/image";
import { useState } from "react";
import type { Doctor } from "@/data/doctors";
import { cn } from "@/lib/utils";

/**
 * Doctor photo with a graceful fallback: if `d.image` is missing or the file
 * has not been uploaded to /public yet, the doctor's initials are shown instead.
 */
export function DoctorPhoto({ d, alt, sizes, className, initialsClassName }: { d: Doctor; alt: string; sizes: string; className?: string; initialsClassName?: string }) {
  const [failed, setFailed] = useState(false);
  if (!d.image || failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-sage-100 via-white to-blush-100">
        <span className={cn("font-display flex h-32 w-32 items-center justify-center rounded-full bg-white/90 text-5xl font-bold text-sage-600 shadow-soft ring-8 ring-white/60", initialsClassName)}>{d.initials}</span>
      </div>
    );
  }
  return (
    <Image
      src={d.image}
      alt={alt}
      fill
      sizes={sizes}
      onError={() => setFailed(true)}
      style={{ objectPosition: d.imagePosition ?? "50% 30%" }}
      className={cn("object-cover", className)}
    />
  );
}
