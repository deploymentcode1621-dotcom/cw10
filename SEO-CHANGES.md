# SEO / launch changes (review of 8 Dec 2026)

| # | Item | Status | What was done |
|---|------|--------|---------------|
| 1 | One official domain | Done in code; Vercel step needed | Site URL defaults to ashwinineurocarecenterlatur.com; all internal links are relative; canonical, OG, hreflang, sitemap and schema use one setting (`NEXT_PUBLIC_SITE_URL`). 301 redirects for cw10-vq7i.vercel.app and www in `next.config.ts` (switch on with `ENFORCE_PRIMARY_DOMAIN=1`). Removed the `host` line in robots.txt. |
| 2 | Counters showing 0 | Done | `CountUp` now renders the real value (1.5, 24, 18) in the HTML; animation replays on top; respects reduced-motion. |
| 3 | One standard address | Done (wording needs confirmation) | Single source in `src/data/site.ts`, used by header/footer/contact/FAQ/About/schema. |
| 4 | One primary phone | Done (needs confirmation) | 02382-225611 labelled "24-hour emergency & ambulance" everywhere; other numbers labelled; tel: links in +91 format. |
| 5 | OPD hours | Done (values NOT confirmed) | Shown in footer, contact page, FAQ; `openingHoursSpecification` in schema (24h emergency + OPD department). |
| 6 | Privacy policy & terms | Done (legal review advised) | `/privacy-policy`, `/terms`, footer links, required consent checkbox under the form. |
| 7 | Accreditation badges | Done | Badges data-driven and hidden until `confirmed: true` with certificate details. |
| 8 | Structured data | Done | Hospital/MedicalOrganization (address, hours, contact points, departments, sameAs, geo when set), Physician per doctor, MedicalWebPage (reviewedBy/lastReviewed when a review is recorded), FAQPage (home + each service), BreadcrumbList on inner pages. |
| 9 | One page per doctor | Done | `/doctors/dr-sudhir-fattepurkar`, `/doctors/dr-geeta-fattepurkar` (+ Marathi). Registration/OPD fields appear once filled. |
| 10 | Unique titles & descriptions | Done | `src/data/seo.ts`; titles per the review; English-only descriptions on English pages, Marathi on Marathi pages. |
| 11 | Deeper service pages | Done (doctor review needed) | Symptoms, when to come to emergency, tests, treatment, recovery, 4–5 FAQs, specialist link, Call/WhatsApp/Directions buttons on all 8 services (`src/data/serviceDetails.ts`). |
| 12 | Medical reviewer & date | Done (waiting for real review) | `src/data/review.ts` + visible "Medically reviewed by…" line; nothing shown until a real date is entered. |
| 13 | Marathi pages | Done (human check needed) | Real `/mr/...` URLs for home, about, services (+8), health guide (+5), doctors (+2), facilities, gallery, contact; hreflang en-IN / mr-IN / x-default; language switch links to the real page; sitemap lists both. |
| 14 | Sticky mobile action bar | Done | Call 24h / WhatsApp / Directions fixed bar on phones. |
| 15 | Reliable, measurable form | Done | After submit: retry WhatsApp, send by SMS, call, or copy the request. GA4 events: `generate_lead`, `click_call`, `click_whatsapp`, `click_directions`, `click_sms` (no personal data sent). |
| 16 | Articles section | Structure ready | Add articles to `src/data/guides.ts` (see README); they get pages, sitemap, schema and Marathi URLs automatically. Writing 2/month is a content task. |
| 17 | Real, optimised photos | Partly | All images go through next/image (served as WebP/AVIF, resized). Descriptive alt text improved. Hero video re-encoded 7.8 MB → 2.4 MB, added missing poster image, `preload="metadata"`. Real new photos must come from the hospital. |
| 18 | Social profiles | Structure ready | Footer links + schema `sameAs` appear when URLs are filled. |
| 19 | Insurers / TPAs | Structure ready | Contact page + FAQ show the list when filled. |
| 20 | Search Console / GA4 / Bing | Structure ready | Env vars for GA4 and verification tags; steps in HOSPITAL-INPUT-NEEDED.md. |
| 21 | Speed / Core Web Vitals | Partly | Lighter hero video, poster, FAQ answers in HTML. Measure in PageSpeed Insights after launch. |
| 22 | Clean-ups | Done | Meta keywords removed. Helpful 404 with emergency numbers and links (noindex). `next-size-adjust` meta is added by Next.js font optimisation to prevent layout shift (CLS) — kept on purpose; it is harmless. |

Also: FAQ answers are now always in the HTML (previously only the open one), so they match the FAQPage schema.
