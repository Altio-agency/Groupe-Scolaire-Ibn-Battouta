import { resolveLocale } from "@/lib/locale";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { PageCta } from "@/components/blocks/PageCta";
import { ActivitiesRow } from "@/components/home/ActivitiesRow/ActivitiesRow";
import { AdmissionsBlock } from "@/components/home/AdmissionsBlock/AdmissionsBlock";
import { Facilities } from "@/components/home/Facilities/Facilities";
import { HomeHero } from "@/components/home/HomeHero/HomeHero";
import { InternationalBand } from "@/components/home/InternationalBand/InternationalBand";
import { LevelPath } from "@/components/home/LevelPath/LevelPath";
import { LocationBox } from "@/components/home/LocationBox/LocationBox";
import { Spotlight } from "@/components/home/Spotlight/Spotlight";
import { StatsStrip } from "@/components/home/StatsStrip/StatsStrip";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "", "home");
}

export default async function HomePage({ params }: Props) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "home.cta" });
  const meta = await getTranslations({ locale, namespace: "meta.home" });

  // Structured data for search engines: the school as a local organisation.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: site.name,
    description: meta("description"),
    url: `${site.url}/${locale}/`,
    telephone: site.phone,
    email: site.emails.general,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "MA" },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:30" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "13:00" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <HomeHero locale={locale} />
      <StatsStrip locale={locale} />
      <LevelPath locale={locale} />
      <Facilities locale={locale} />
      <Spotlight locale={locale} />
      <InternationalBand locale={locale} />
      <ActivitiesRow locale={locale} />
      <AdmissionsBlock locale={locale} />
      <LocationBox locale={locale} />
      <PageCta locale={locale} title={t.rich("title", rich)} text={t("text")} />
    </>
  );
}
