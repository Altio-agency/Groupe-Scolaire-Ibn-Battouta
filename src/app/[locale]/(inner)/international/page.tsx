import { resolveLocale } from "@/lib/locale";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { COUNTRIES } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { rich } from "@/lib/rich";
import type { ImageName } from "@/lib/images";
import { Link } from "@/i18n/navigation";
import { PageCta } from "@/components/blocks/PageCta";
import { DataTable } from "@/components/ui/DataTable/DataTable";
import { Grid } from "@/components/ui/Grid/Grid";
import { Icon } from "@/components/ui/Icon/Icon";
import { PhotoCard } from "@/components/ui/Card/Card";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow, SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { Split } from "@/components/ui/Split/Split";
import { Steps, type StepItem } from "@/components/ui/Steps/Steps";
import s from "../page.module.scss";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "international", "international");
}

const IMAGES: { image: ImageName; position: string }[] = [
  { image: "paris", position: "60% 40%" },
  { image: "london", position: "70% 40%" },
  { image: "berlin", position: "50% 45%" },
];

export default async function InternationalPage({ params }: Props) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "intl" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const cards = t.raw("choose.cards") as { code: string; name: string; text: string; link: string; alt: string }[];

  return (
    <>
      <PageHero
        variant="band"
        crumbs={[{ label: nav("home"), href: "/" }, { label: t("hero.crumb") }]}
        crumbsLabel={nav("breadcrumbs")}
        eyebrow={t("hero.eyebrow")}
        title={t.rich("hero.title", rich)}
        lead={t("hero.lead")}
        image="zellige-fountain"
        imageAlt={t("hero.alt")}
        imagePosition="50% 35%"
      />

      <Section>
        <SectionHead eyebrow={t("choose.eyebrow")} title={t.rich("choose.title", rich)} aside={t("choose.aside")} />
        <Grid cols={3}>
          {cards.map((c, i) => (
            <PhotoCard key={c.code} image={IMAGES[i].image} position={IMAGES[i].position} alt={c.alt} tags={[c.code]} title={c.name}>
              <p>{c.text}</p>
              <Link href={`/international/${COUNTRIES[i]}`} className={s.link}>
                {c.link} <Icon name="arrow" size={16} />
              </Link>
            </PhotoCard>
          ))}
        </Grid>
        <p className={s.note}>{t("note")}</p>
      </Section>

      <Section tone="white">
        <Split
          ratio="right"
          left={
            <>
              <Eyebrow>{t("how.eyebrow")}</Eyebrow>
              <h2>{t.rich("how.title", rich)}</h2>
              <p className={s.lead}>{t("how.lead")}</p>
            </>
          }
          right={<Steps items={t.raw("how.steps") as StepItem[]} />}
        />
      </Section>

      <Section>
        <SectionHead eyebrow={t("calendar.eyebrow")} title={t.rich("calendar.title", rich)} aside={t("calendar.aside")} />
        <DataTable caption={t("calendar.caption")} columns={t.raw("calendar.columns") as string[]} rows={t.raw("calendar.rows") as string[][]} hourColumns={[0]} pillColumns={[2]} boldColumns={[]} />
      </Section>

      <PageCta locale={locale} title={t.rich("cta.title", rich)} text={t("cta.text")} whatsappLabel={t("cta.action")} />
    </>
  );
}
