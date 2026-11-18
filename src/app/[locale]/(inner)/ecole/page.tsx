import { resolveLocale } from "@/lib/locale";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { PageCta } from "@/components/blocks/PageCta";
import { PhotoStrip, Quote, type StripPhoto } from "@/components/blocks/Blocks";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { Grid } from "@/components/ui/Grid/Grid";
import type { IconName } from "@/components/ui/Icon/Icon";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow, SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { Timeline, type TimelineItem } from "@/components/ui/Steps/Steps";
import { Split } from "@/components/ui/Split/Split";
import s from "../page.module.scss";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "ecole", "school");
}

export default async function SchoolPage({ params }: Props) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "school" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const common = await getTranslations({ locale, namespace: "common" });
  const photos = t.raw("spaces.photos") as { caption: string; alt: string }[];
  const strip: StripPhoto[] = [
    { image: "library", alt: photos[0].alt, caption: photos[0].caption },
    { image: "reading-stairs", alt: photos[1].alt, caption: photos[1].caption, position: "50% 40%" },
    { image: "mural-classroom", alt: photos[2].alt, caption: photos[2].caption },
  ];

  return (
    <>
      <PageHero
        variant="band"
        crumbs={[{ label: nav("home"), href: "/" }, { label: t("hero.crumb") }]}
        crumbsLabel={nav("breadcrumbs")}
        eyebrow={t("hero.eyebrow")}
        title={t.rich("hero.title", rich)}
        lead={t("hero.lead")}
        image="courtyard"
        imageAlt={t("hero.alt")}
        imagePosition="50% 45%"
      />

      <Section>
        <Split
          align="center"
          left={
            <>
              <Eyebrow>{t("story.eyebrow")}</Eyebrow>
              <h2>{t.rich("story.title", rich)}</h2>
              <p className={s.lead}>{t("story.p1")}</p>
              <p className={s.muted}>{t("story.p2")}</p>
            </>
          }
          right={<Timeline items={t.raw("story.timeline") as TimelineItem[]} />}
        />
        <p className={s.note}>{t("story.note")}</p>
      </Section>

      <Section tone="white">
        <SectionHead eyebrow={t("values.eyebrow")} title={t.rich("values.title", rich)} aside={t("values.aside")} />
        <Grid cols={3}>
          {(t.raw("values.items") as { icon: IconName; title: string; text: string }[]).map((v) => (
            <Card key={v.title} icon={v.icon} title={v.title}>
              <p>{v.text}</p>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section>
        <Quote image="teacher-portrait" imageAlt={t("quote.alt")} quote={t("quote.text")} cite={t("quote.cite")} />
      </Section>

      <Section tone="white">
        <SectionHead eyebrow={t("spaces.eyebrow")} title={t.rich("spaces.title", rich)} aside={t("spaces.aside")} />
        <PhotoStrip photos={strip} />
        <Grid cols={4} className={s.gap}>
          {(t.raw("spaces.items") as { title: string; text: string }[]).map((i) => (
            <Card key={i.title} title={i.title} compact>
              <p>{i.text}</p>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section>
        <SectionHead eyebrow={t("team.eyebrow")} title={t.rich("team.title", rich)} aside={t("team.aside")} />
        <Grid cols={4}>
          {(t.raw("team.items") as { initial: string; title: string; text: string }[]).map((m) => (
            <Card key={m.title} title={m.title} center>
              <span className={s.initial} aria-hidden="true">
                {m.initial}
              </span>
              <p>{m.text}</p>
            </Card>
          ))}
        </Grid>
        <p className={s.note}>{t("team.note")}</p>
      </Section>

      <PageCta
        locale={locale}
        title={t.rich("cta.title", rich)}
        text={t("cta.text")}
        whatsappLabel={common("bookVisit")}
      />
    </>
  );
}
