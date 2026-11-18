import { resolveLocale } from "@/lib/locale";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { DayStrip, LevelDetail, type DaySlot, type LevelDetailData } from "@/components/blocks/Blocks";
import { PageCta } from "@/components/blocks/PageCta";
import { Link } from "@/i18n/navigation";
import { Callout } from "@/components/ui/Callout/Callout";
import { DataTable } from "@/components/ui/DataTable/DataTable";
import { CheckList } from "@/components/ui/List/List";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow, SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { Split } from "@/components/ui/Split/Split";
import s from "../page.module.scss";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "programmes", "programs");
}

type RawLevel = Omit<LevelDetailData, "learnTitle" | "langTitle" | "hoursTitle">;

export default async function ProgramsPage({ params }: Props) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "programs" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const labels = t.raw("labels") as Record<"learnChild" | "learnStudent" | "languages" | "hours", string>;
  const levels = (t.raw("levels") as RawLevel[]).map<LevelDetailData>((l) => ({
    ...l,
    learnTitle: l.id === "lycee" ? labels.learnStudent : labels.learnChild,
    langTitle: labels.languages,
    hoursTitle: labels.hours,
  }));

  return (
    <>
      <PageHero
        variant="plain"
        crumbs={[{ label: nav("home"), href: "/" }, { label: t("hero.crumb") }]}
        crumbsLabel={nav("breadcrumbs")}
        eyebrow={t("hero.eyebrow")}
        title={t.rich("hero.title", rich)}
        lead={t("hero.lead")}
        extra={
          <ul className={s.chips}>
            {levels.map((l) => (
              <li key={l.id}>
                <Link href={`/programmes#${l.id}`}>{l.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/programmes#externes">{t("hero.externalLink")}</Link>
            </li>
          </ul>
        }
        aside={
          <Callout icon="clock" title={t("hero.callout.title")}>
            {t("hero.callout.text")}
          </Callout>
        }
      />

      <Section>
        {levels.map((l) => (
          <LevelDetail key={l.id} level={l} />
        ))}
        <p className={s.note}>{t("levelsNote")}</p>
      </Section>

      <Section tone="white">
        <SectionHead eyebrow={t("day.eyebrow")} title={t.rich("day.title", rich)} aside={t("day.aside")} />
        <DayStrip slots={t.raw("day.slots") as DaySlot[]} />
      </Section>

      <Section>
        <SectionHead eyebrow={t("languagesTable.eyebrow")} title={t.rich("languagesTable.title", rich)} aside={t("languagesTable.aside")} />
        <DataTable caption={t("languagesTable.caption")} columns={t.raw("languagesTable.columns") as string[]} rows={t.raw("languagesTable.rows") as string[][]} pillColumns={[5]} />
      </Section>

      <Section tone="sand" id="externes">
        <Split
          align="center"
          left={
            <>
              <Eyebrow>{t("external.eyebrow")}</Eyebrow>
              <h2>{t.rich("external.title", rich)}</h2>
              <p className={s.lead}>{t("external.lead")}</p>
              <CheckList items={t.raw("external.list") as string[]} />
            </>
          }
          right={<DataTable caption={t("external.caption")} columns={t.raw("external.columns") as string[]} rows={t.raw("external.rows") as string[][]} hourColumns={[1]} />}
        />
      </Section>

      <PageCta locale={locale} title={t.rich("cta.title", rich)} text={t("cta.text")} />
    </>
  );
}
