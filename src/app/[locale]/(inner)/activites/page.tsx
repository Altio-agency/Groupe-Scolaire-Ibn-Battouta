import { resolveLocale } from "@/lib/locale";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { rich } from "@/lib/rich";
import type { ImageName } from "@/lib/images";
import { PageCta } from "@/components/blocks/PageCta";
import { Card, PhotoCard } from "@/components/ui/Card/Card";
import { DataTable } from "@/components/ui/DataTable/DataTable";
import { Grid } from "@/components/ui/Grid/Grid";
import { Media } from "@/components/ui/Media/Media";
import { Breadcrumbs } from "@/components/ui/PageHero/PageHero";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow, SectionHead } from "@/components/ui/SectionHead/SectionHead";
import s from "../page.module.scss";
import p from "./activites.module.scss";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "activites", "activities");
}

const CLUB_IMAGES: { image: ImageName; position?: string }[] = [
  { image: "football", position: "40% 40%" },
  { image: "ceramics", position: "40% 50%" },
  { image: "piano" },
  { image: "chess" },
  { image: "robotics-build", position: "30% 50%" },
  { image: "trip", position: "50% 60%" },
];

const MOSAIC: { image: ImageName; position?: string; className: string }[] = [
  { image: "ceramics", position: "40% 50%", className: p.m1 },
  { image: "chess", className: p.m2 },
  { image: "football", position: "40% 40%", className: p.m3 },
  { image: "piano", className: p.m4 },
  { image: "robotics-lego", className: p.m5 },
];

export default async function ActivitiesPage({ params }: Props) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "activities" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const clubs = t.raw("clubs.items") as { tags: string[]; title: string; text: string; alt: string }[];
  const alts = t.raw("hero.alts") as string[];
  const chips = t.raw("hero.chips") as string[];

  return (
    <>
      <header className={p.hero}>
        <div className={p.heroGrid}>
          <div className={p.heroText}>
            <Breadcrumbs items={[{ label: nav("home"), href: "/" }, { label: t("hero.crumb") }]} label={nav("breadcrumbs")} />
            <Eyebrow>{t("hero.eyebrow")}</Eyebrow>
            <h1>{t.rich("hero.title", rich)}</h1>
            <p className={s.lead}>{t("hero.lead")}</p>
            <ul className={p.chips}>
              {chips.map((c, i) => (
                <li key={c} className={i === 0 ? p.on : undefined}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className={p.mosaic}>
            {MOSAIC.map((m, i) => (
              <div key={m.image} className={m.className}>
                <Media name={m.image} alt={alts[i]} position={m.position} priority={i === 0} sizes="(min-width: 1024px) 18vw, 40vw" />
              </div>
            ))}
          </div>
        </div>
      </header>

      <Section tone="white">
        <SectionHead eyebrow={t("clubs.eyebrow")} title={t.rich("clubs.title", rich)} aside={t("clubs.aside")} />
        <Grid cols={3}>
          {clubs.map((c, i) => (
            <PhotoCard key={c.title} image={CLUB_IMAGES[i].image} position={CLUB_IMAGES[i].position} alt={c.alt} tags={c.tags} title={c.title}>
              <p>{c.text}</p>
            </PhotoCard>
          ))}
        </Grid>
      </Section>

      <Section id="horaires">
        <SectionHead eyebrow={t("schedule.eyebrow")} title={t.rich("schedule.title", rich)} aside={t("schedule.aside")} />
        <DataTable caption={t("schedule.caption")} columns={t.raw("schedule.columns") as string[]} rows={t.raw("schedule.rows") as string[][]} hourColumns={[1]} boldColumns={[0, 2]} />
      </Section>

      <Section tone="sand">
        <SectionHead eyebrow={t("events.eyebrow")} title={t.rich("events.title", rich)} aside={t("events.aside")} />
        <Grid cols={4}>
          {(t.raw("events.items") as { when: string; title: string; text: string }[]).map((e) => (
            <Card key={e.title} eyebrow={e.when} title={e.title}>
              <p>{e.text}</p>
            </Card>
          ))}
        </Grid>
      </Section>

      <PageCta locale={locale} title={t.rich("cta.title", rich)} text={t("cta.text")} whatsappLabel={t("cta.action")} />
    </>
  );
}
