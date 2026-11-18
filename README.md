# Groupe Scolaire Ibn Battouta: public website (front end)

> Website template for a private school in Morocco (Altio). The photos are free-licence stand-ins and the legal text is template text: replace the photos with the school's own and have the legal page reviewed before launch. French first, with English and Spanish. Arabic appears in the logo's hover card (full name) and as one tagline on the home page.
> Design source: `../design/pages/*` (renders) and `../README.md` (scope). This repo holds the **public website only**. The private portal (schedule, announcements, attendance) comes later and needs a server.

## Stack
Next.js 16 (App Router, static export) · React 19 · TypeScript strict · SCSS modules + CSS tokens · next-intl (`/fr` `/en` `/es`) · zod · lucide-react · clsx. No UI library, no Tailwind, no analytics.

## Run it
```bash
npm install
npm run dev        # http://localhost:3000  (redirects to /fr/)
npm run build      # checks messages, then exports the site to ./out
npm run check      # typecheck + message key parity (FR = source, EN and ES must match)
```
Node 22 or newer. Copy `.env.example` to `.env.local` if you want to change the public URL or enable a form endpoint. Nothing needs a secret.

## Pages (each in FR, EN, ES)
Home · School · Programmes (levels, day by the hour, languages, outside pupils) · Robotics (6–14) · Support and inclusion (autism, special needs) · International (+ France, United Kingdom, Germany) · Activities (clubs timetable) · Admissions (form) · Contact (form, hours, plan) · FAQ (FAQPage data) · Privacy and legal notice (template text) · 404. Header and footer are shared. The logo is a wordmark only, "Ibn Battuta." in Bricolage Grotesque with a saffron dot; hovering it reveals the full name in English and Arabic. Motion: slide-in on load and on scroll, an animated SVG school illustration on the home page, a shaking WhatsApp button every 5 s (all off with reduced motion).

## Where things live
| Path | What |
|---|---|
| `src/config/site.ts` | **brand.config**: name, phone, WhatsApp number, e-mails, hours, social links, portal URL. Edit this to re-brand. |
| `src/messages/{fr,en,es}.json` | Every visible string (typed from `fr.json`). Rich text uses `<em>` for the saffron keyword. |
| `src/styles/` | `_tokens.scss` (colours, radius, shadows), `_abstracts.scss` (functions, `mq`, `text` scale), `globals.scss`. |
| `src/components/ui` | Kit: Button, Section, Card, DataTable (stacks on phones), Accordion, Steps, PageHero (4 layouts), CtaBand, Media… |
| `src/components/{layout,home,blocks,forms}` | Header (mobile menu), footer, home sections, page blocks, `LeadForm`. |
| `src/app/[locale]/(home)` and `(inner)` | Route groups: only `(home)` shows the Arabic accent. |
| `public/images` | Free-licence photos as WebP (800 and 1600 px). Credits in `CREDITS.md`. |

## Forms (no backend needed)
`src/lib/leads.ts`: if `NEXT_PUBLIC_LEAD_ENDPOINT` is set, the form posts JSON there (a small PHP endpoint on the host, later the portal API). If not, the visitor gets a ready WhatsApp message (contact, admission, trial) or an e-mail (newsletter). Validation uses zod with translated messages and a honeypot field. No card data is ever requested.

## Deploying
`npm run build` produces static files in `out/`: upload them to any static host (Hostinger Premium works) from a **Linux CI job** (GitHub Actions). Building on Windows writes some Next "RSC payload" files in nested folders instead of flat names; the site still works, but client-side prefetching of those files returns 404 until it is built on Linux. `/` redirects to `/fr/`; unknown URLs show `/404.html`. Set `NEXT_PUBLIC_SITE_URL` before building (sitemap, canonical and hreflang use it).

## Security and performance (static host)
`public/.htaccess` is copied into `out/` and sets HTTPS redirect, security headers (CSP, HSTS, nosniff, frame, referrer, permissions) and long caching for hashed files and WebP. There is no server code, no database and no secret, so the attack surface is the static files and the form fallback (WhatsApp or e-mail). Run `npm audit` before each release.

## Quality notes
- Mobile first, no horizontal scroll at 390 px; dark mode intentionally not included.
- Skip link, landmarks, visible focus, 44 px targets, reduced-motion respected, labelled forms, `aria-expanded` accordions.
- Per page: title, description, canonical, hreflang, Open Graph. JSON-LD: `School` on home, `FAQPage` on FAQ.
- Cookie banner records a choice in `localStorage`; the site sets no tracking cookie.

## Not done yet
Legal text is a template to be reviewed for the school's country. Real photos, partner names, results and prices are placeholders. Lighthouse and axe runs, a real map embed, the portal front end and the backend are not part of this step. Arabic text elsewhere is deliberately absent.
