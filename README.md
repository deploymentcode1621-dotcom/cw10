# Ashwini Accident & Neuro Care Center, Latur — Website

Next.js (App Router) · TypeScript · Tailwind CSS 3 · Framer Motion · English ⇄ मराठी

## Run
```bash
npm install
cp .env.example .env.local     # set NEXT_PUBLIC_SITE_URL to the live domain
npm run dev                    # http://localhost:3000
npm run build && npm start
```

## Structure
```
src/
  app/                 routes + SEO (layout, sitemap.ts, robots.ts, manifest.ts, JSON-LD)
    page.tsx           Home
    about/ services/ services/[slug]/ health-guide/ health-guide/[slug]/
    doctors/ facilities/ contact/
  components/
    layout/            TopBar, Header, Footer, FloatingActions (WhatsApp/Call/Map), LanguageToggle
    home/              Hero, Marquee, Glance (bento), SymptomNavigator, StrokeSection, TechTabs,
                       CareJourney, DoctorsPreview, FaqSection, CtaSection
    pages/             page bodies    ui/  AnimatedLogo, Reveal, CountUp, EcgLine, ...
  data/                ALL content: site.ts (phones/address), services, guides, facilities, doctors, faqs
  context/LanguageContext.tsx
```

## Before launch
See **HOSPITAL-INPUT-NEEDED.md** (what the hospital must confirm, launch steps) and **SEO-CHANGES.md** (what changed).

## English and Marathi URLs
English pages live at `/…`, Marathi at `/mr/…` (e.g. `/services/stroke-care` and `/mr/services/stroke-care`).
The language comes from the URL. Route files are thin; page logic is in `src/routes/index.tsx`.
Use `import Link from "@/components/ui/LocalLink"` in components so links stay in the visitor's language.

## Adding a health article (2 per month recommended)
1. Add an entry to `src/data/guides.ts` (English + Marathi) and a title/description in `src/data/seo.ts` → `guideSeo`.
2. After a doctor reviews it, add `"guide:<slug>": { doctorId, date }` in `src/data/review.ts`.
3. Update `CONTENT_UPDATED` in `src/app/sitemap.ts`. The page, Marathi page, sitemap and schema are created automatically.

## How the English/Marathi translation stays correct
Every text is written as a pair, side by side:
* In components: `t("English text", "मराठी मजकूर")`
* In data files: `bi("English", "मराठी")`

When you edit a line, the other language is right next to it, and TypeScript refuses `bi()` with a missing language.
The EN | मराठी switch in the header links to the same page in the other language.

## Things to update
* `src/data/site.ts` — address, phone numbers + labels, OPD hours, accreditations, social links, insurers, Google profile link
* `src/data/doctors.ts` — doctors (add `image` for Dr. Geeta when a photo is available)
* `NEXT_PUBLIC_SITE_URL` — your final domain
* Content comes from the hospital brochure; have the hospital confirm it before launch.
