"use client";

import Script from "next/script";
import { useEffect } from "react";
import { GA_ID, track } from "@/lib/analytics";

/**
 * Loads GA4 (only if NEXT_PUBLIC_GA_ID is set) and records, site-wide:
 *  - click_call      every tel: link       (param: number)
 *  - click_whatsapp  every wa.me link
 *  - click_directions every Google Maps link
 *  - click_sms       SMS fallback links
 * The appointment form sends generate_lead itself (see ContactView).
 * Mark click_call / click_whatsapp / generate_lead as key events in GA4 to count enquiries.
 */
export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const where = window.location.pathname;
      if (href.startsWith("tel:")) track("click_call", { number: href.slice(4), page: where });
      else if (href.includes("wa.me/")) track("click_whatsapp", { page: where });
      else if (href.startsWith("sms:")) track("click_sms", { page: where });
      else if (/google\.[^/]+\/maps|maps\.app\.goo\.gl|g\.page/.test(href)) track("click_directions", { page: where });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
