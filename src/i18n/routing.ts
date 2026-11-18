import { defineRouting } from "next-intl/routing";

// French is the primary language. English and Spanish are the other two. No Arabic language option.
export const routing = defineRouting({
  locales: ["fr", "en", "es"],
  defaultLocale: "fr",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

export const localeLabels: Record<Locale, string> = { fr: "FR", en: "EN", es: "ES" };
export const localeNames: Record<Locale, string> = { fr: "Français", en: "English", es: "Español" };
