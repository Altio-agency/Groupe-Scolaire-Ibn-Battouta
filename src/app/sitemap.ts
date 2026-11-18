import type { Locale } from "@/i18n/routing";
import type { MetadataRoute } from "next";
import { SITE_ROUTES, site } from "@/config/site";
import { routing } from "@/i18n/routing";

export const dynamic = "force-static";

// One entry per page and language, each with the alternates for the other two languages.
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: Locale, path: string) => `${site.url}/${locale}/${path ? `${path}/` : ""}`;
  return SITE_ROUTES.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: url(locale, path),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, url(l, path)])) },
    })),
  );
}
