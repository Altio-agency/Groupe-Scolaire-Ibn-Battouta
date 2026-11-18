import { resolveLocale } from "@/lib/locale";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { COUNTRIES, type CountrySlug } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { raw } from "@/lib/raw";
import { PageCta } from "@/components/blocks/PageCta";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion/Accordion";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { FactsList } from "@/components/ui/Callout/Callout";
import { DataTable } from "@/components/ui/DataTable/DataTable";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow, SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { Split } from "@/components/ui/Split/Split";
import type { ImageName } from "@/lib/images";
import s from "../../page.module.scss";

// The URL slug is French in every language; the messages key is short.
const KEYS = { france: "france", "royaume-uni": "uk", allemagne: "germany" } as const satisfies Record<CountrySlug, string>;
const IMAGES: Record<CountrySlug, { image: ImageName; position: string }> = {
  france: { image: "paris", position: "60% 40%" },
  "royaume-uni": { image: "london", position: "70% 40%" },
  allemagne: { image: "berlin", position: "50% 45%" },
};

type Props = { params: Promise<{ locale: string; country: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => COUNTRIES.map((country) => ({ locale, country })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const [locale, { country }] = [await resolveLocale(params), await params];
  if (!(country in KEYS)) return {};
  return pageMetadata(locale, `international/${country}`, KEYS[country as CountrySlug]);
}

export default async function CountryPage({ params }: Props) {
  const [locale, { country }] = [await resolveLocale(params), await params];
  if (!(country in KEYS)) notFound();
  setRequestLocale(locale);
  const slug = country as CountrySlug;
  const key = KEYS[slug];
  const c = await getTranslations({ locale, namespace: `countries.${key}` });
  const p = await getTranslations({ locale, namespace: "countryPage" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const fl = raw<Record<"levels" | "language" | "certificate" | "rhythm" | "price" | "onRequest", string>>(p, "factLabels");
  const offers = c.raw("offers") as { title: string; text: string }[];
  const img = IMAGES[slug];

  return (
    <>
      <PageHero
        variant="band"
        crumbs={[{ label: nav("home"), href: "/" }, { label: nav("international"), href: "/international" }, { label: c("name") }]}
        crumbsLabel={nav("breadcrumbs")}
        eyebrow={`${p("eyebrowPrefix")} ${c("code")}`}
        title={c.rich("title", rich)}
        lead={c("lead")}
        image={img.image}
        imageAlt={c("alt")}
        imagePosition={img.position}
      />

      <Section>
        <Split
          ratio="left"
          left={
            <>
              <Eyebrow>{p("offers.eyebrow")}</Eyebrow>
              <h2>{p.rich("offers.title", rich)}</h2>
              <div className={s.stack}>
                {offers.map((o, i) => (
                  <Card key={o.title} eyebrow={String(i + 1)} title={o.title}>
                    <p>{o.text}</p>
                  </Card>
                ))}
              </div>
            </>
          }
          right={
            <div className={s.sticky}>
              <FactsList
                items={[
                  { label: fl.levels, value: c("levels") },
                  { label: fl.language, value: c("language") },
                  { label: fl.certificate, value: c("certificate") },
                  { label: fl.rhythm, value: c("rhythm") },
                  { label: fl.price, value: fl.onRequest },
                ]}
              />
              <div className={s.stack}>
                <Button href="/contact#message" block className={s.topGap}>
                  {p("info")}
                </Button>
              </div>
            </div>
          }
        />
        <p className={s.note}>{p("note")}</p>
      </Section>

      <Section tone="white">
        <Split
          ratio="right"
          left={
            <>
              <Eyebrow>{p("rhythm.eyebrow")}</Eyebrow>
              <h2>{p.rich("rhythm.title", rich)}</h2>
              <p className={s.lead}>{p("rhythm.lead")}</p>
            </>
          }
          right={<DataTable caption={p("rhythm.eyebrow")} columns={p.raw("rhythm.columns") as string[]} rows={c.raw("week") as string[][]} hourColumns={[0]} boldColumns={[]} />}
        />
      </Section>

      <Section narrow>
        <SectionHead eyebrow={p("faq.eyebrow")} title={p.rich("faq.title", rich)} />
        <Accordion items={c.raw("faq") as AccordionItem[]} openFirst />
      </Section>

      <PageCta locale={locale} title={c.rich("ctaTitle", rich)} text={p("cta.text")} whatsappLabel={p("cta.ask")} secondary={{ href: "/international", label: p("cta.others") }} />
    </>
  );
}
