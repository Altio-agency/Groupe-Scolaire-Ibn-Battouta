import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";

type MetaKey =
  | "home" | "school" | "programs" | "robotics" | "inclusion" | "international"
  | "france" | "uk" | "germany" | "activities" | "admissions" | "contact" | "faq" | "privacy";

const ogLocale: Record<Locale, string> = { fr: "fr_MA", en: "en_GB", es: "es_ES" };

function url(locale: Locale, path: string): string {
  return `${site.url}/${locale}/${path ? `${path}/` : ""}`;
}

// Title <= 60 characters, description <= 155. Canonical + hreflang on every page.
export async function pageMetadata(locale: Locale, path: string, key: MetaKey): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t(`${key}.title`);
  const description = t(`${key}.description`);
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = url(l, path);
  languages["x-default"] = url(routing.defaultLocale, path);
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: { canonical: url(locale, path), languages },
    openGraph: {
      title,
      description,
      url: url(locale, path),
      siteName: site.name,
      locale: ogLocale[locale],
      type: "website",
      images: [{ url: "/images/hero-tangier-1600.webp", width: 1600, height: 2326, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
