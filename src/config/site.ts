// brand.config: the one file a buyer edits to re-brand the template. Components hold no brand values.
// Everything here is SAMPLE data for a fictional concept case study. Replace before real use.

export const site = {
  name: "Groupe Scolaire Ibn Battouta",
  shortName: "Ibn Battouta",
  monogram: "IB",
  arabicName: "مجموعة مدارس ابن بطوطة",
  arabicTagline: "متجذرون في طنجة، منفتحون على العالم",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ibn-battouta.example",
  city: "Tanger",
  address: "[Adresse], Tanger",
  phone: "+212 5 39 00 00 00",
  phoneHref: "tel:+212539000000",
  // Digits only, country code first. Used for wa.me links.
  whatsapp: "212600000000",
  emails: {
    general: "contact@ecole.example",
    admissions: "admissions@ecole.example",
    clubs: "clubs@ecole.example",
    inclusion: "inclusion@ecole.example",
    international: "international@ecole.example",
  },
  timeZone: "Africa/Casablanca",
  // Opening hours for the "open now" tag. Days: 0 = Sunday ... 6 = Saturday.
  hours: [
    { days: [1, 2, 3, 4, 5], open: "08:00", close: "17:30" },
    { days: [6], open: "09:00", close: "13:00" },
  ],
  social: [
    { label: "Facebook", short: "FB", href: "https://www.facebook.com/" },
    { label: "Instagram", short: "IG", href: "https://www.instagram.com/" },
    { label: "YouTube", short: "YT", href: "https://www.youtube.com/" },
  ],
  // Private portal (built later, on a server). The link is hidden until the URL is set.
  portalUrl: "",
} as const;

export const SITE_ROUTES = [
  "",
  "ecole",
  "programmes",
  "robotique",
  "inclusion",
  "international",
  "international/france",
  "international/royaume-uni",
  "international/allemagne",
  "activites",
  "admissions",
  "contact",
  "faq",
  "confidentialite",
] as const;

export const COUNTRIES = ["france", "royaume-uni", "allemagne"] as const;
export type CountrySlug = (typeof COUNTRIES)[number];
