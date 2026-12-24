// brand.config: the one file a buyer edits to re-brand the template. Components hold no brand values.
// Edit the values below with the school's own details.

export const site = {
  name: "Ibn Battouta School Group",
  shortName: "Ibn Battouta",
  wordmark: "Ibn Battuta",
  arabicName: "مجموعة مدارس ابن بطوطة",
  arabicTagline: "متجذرون في طنجة، منفتحون على العالم",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ibsg.ma",
  city: "Tanger",
  address: "Tanger",
  phone: "+212 000 000 000",
  phoneHref: "tel:+212000000000",
  // Digits only, country code first. Used for wa.me links.
  whatsapp: "212000000000",
  emails: {
    general: "contact@ibnbattouta-demo.com",
    admissions: "contact@ibnbattouta-demo.com",
    clubs: "contact@ibnbattouta-demo.com",
    inclusion: "contact@ibnbattouta-demo.com",
    international: "contact@ibnbattouta-demo.com",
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
