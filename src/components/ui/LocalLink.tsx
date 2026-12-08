"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLang } from "@/context/LanguageContext";

/** Drop-in replacement for next/link that keeps visitors in their language (/mr/... for Marathi). */
export default function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const { href: localize } = useLang();
  const h = typeof href === "string" ? localize(href) : href;
  return <NextLink href={h} {...rest} />;
}
