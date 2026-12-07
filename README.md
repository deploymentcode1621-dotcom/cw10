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

## How the English/Marathi translation stays correct
Every text is written as a pair, side by side:
* In components: `t("English text", "मराठी मजकूर")`
* In data files: `bi("English", "मराठी")`

When you edit a line, the other language is right next to it, and TypeScript refuses `bi()` with a missing language.
The visitor's choice is remembered (EN | मराठी switch in the header).

## Things to update
* `src/data/site.ts` — phone numbers, WhatsApp number (`whatsapp`), map link
* `src/data/doctors.ts` — doctors (add `image` for Dr. Geeta when a photo is available)
* `NEXT_PUBLIC_SITE_URL` — your final domain
* Content comes from the hospital brochure; have the hospital confirm it before launch.
