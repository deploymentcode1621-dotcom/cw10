# Information needed from the hospital before launch

Everything below is already wired into the code. Change ONE value in the file shown and it updates every
page, the footer, the contact page and the Google schema. Search the code for `TODO(hospital)` to find each spot.

| # | What | Where to change it | Current value / behaviour |
|---|------|--------------------|---------------------------|
| 1 | **Official address wording**: "Sadbhavana Nagar" or "Mantri Nagar" (a public directory says Mantri Nagar). Must match the Google Business Profile exactly. | `src/data/site.ts` → `addressParts`, `address` | Sadbhavana Nagar, Ausa Road, Latur – 413512 (from the brochure) |
| 2 | **Primary phone number** and labels of the others | `src/data/site.ts` → `landline`, `strokeHelpline`, `mobile1`, `mobile2` | Primary = 02382-225611 (24-hour emergency & ambulance). 848284 3108 = Stroke helpline, 787 5555 840 = WhatsApp & appointments, 937 1178 367 = Office (label is a guess, please confirm) |
| 3 | **OPD days and timings** | `src/data/site.ts` → `opdHours`, `opdClosedNote` | Mon–Sat 11 AM – 4 PM, Sunday closed (from a public directory — **NOT confirmed**, shown on the site and in schema; fix before launch) |
| 4 | **Accreditation certificates** (NABH, ISO 9001:2015): certificate number and validity | `src/data/site.ts` → `accreditations` (set `confirmed: true`, add `certificateNo`, `validUntil`) | Badges are **hidden** until confirmed |
| 5 | **Google Business Profile link** (share link) and map coordinates | `src/data/site.ts` → `googleProfileUrl`, `geo` | Empty; Directions buttons use a Google Maps search meanwhile |
| 6 | **Social profiles** (Facebook, Instagram, YouTube) | `src/data/site.ts` → `social` | Empty → hidden |
| 7 | **Insurers / TPAs** for cashless | `src/data/site.ts` → `insurers` | Empty → list hidden; general "cashless available" text stays |
| 8 | **Doctors**: confirm names/degrees, MMC registration numbers (with consent), OPD days, Dr. Geeta's photo | `src/data/doctors.ts` → `registration`, `opd`, `image` | Registration and OPD hidden until filled; Dr. Geeta shows initials |
| 9 | **Medical review**: a doctor must read every service page and health guide, then record name + date | `src/data/review.ts` | No "Medically reviewed by" line is shown until a real date is added |
| 10 | **Marathi translations** (all `/mr/` pages, `src/data/serviceDetails.ts`, `src/data/seo.ts`) | same files | Written by us; need a check by a fluent Marathi speaker |
| 11 | **Privacy policy & terms**: name / e-mail of the person handling privacy requests; legal adviser review | `src/data/site.ts` → `privacyContact`; `src/app/privacy-policy`, `src/app/terms` | "The Hospital Administrator", office phone, no e-mail |
| 12 | **Real photos** of the hospital, equipment and team (and consent for any staff/patients shown) | `public/images/...` | Existing photos kept |
| 13 | **Search Console, GA4, Bing** IDs / access | Vercel environment variables (see `.env.example`) | Not set → analytics off |

## Launch steps that need Vercel / Google access (cannot be done in code)
1. Vercel → Project → Settings → Domains: add `ashwinineurocarecenterlatur.com` as primary; add `www.` to redirect to it.
2. Vercel → Environment Variables (Production): `NEXT_PUBLIC_SITE_URL=https://ashwinineurocarecenterlatur.com`, then once the domain works `ENFORCE_PRIMARY_DOMAIN=1` (301 from cw10-vq7i.vercel.app and www). Redeploy.
3. Google Search Console: add a **Domain** property (DNS TXT record), submit `https://ashwinineurocarecenterlatur.com/sitemap.xml`.
4. GA4: create a property, set `NEXT_PUBLIC_GA_ID`; in GA4 mark `generate_lead`, `click_call`, `click_whatsapp` as key events.
5. Bing Webmaster Tools: import from Search Console (or set `NEXT_PUBLIC_BING_VERIFICATION`).
6. Test: Rich Results Test + Schema Markup Validator on `/`, a service page, a doctor page; PageSpeed Insights (mobile).
7. Update the address/phone/hours on Google Business Profile and directory listings (Justdial, Bajaj Finserv Health, etc.) to match the site exactly.
