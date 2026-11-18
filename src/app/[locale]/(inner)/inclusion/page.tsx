import { resolveLocale } from "@/lib/locale";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { PageCta } from "@/components/blocks/PageCta";
import { PictoSchedule, type PictoStep } from "@/components/blocks/Blocks";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion/Accordion";
import { Button } from "@/components/ui/Button/Button";
import { Callout } from "@/components/ui/Callout/Callout";
import { Card } from "@/components/ui/Card/Card";
import { DataTable } from "@/components/ui/DataTable/DataTable";
import { Grid } from "@/components/ui/Grid/Grid";
import type { IconName } from "@/components/ui/Icon/Icon";
import { CheckList } from "@/components/ui/List/List";
import { Media } from "@/components/ui/Media/Media";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow, SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { Split } from "@/components/ui/Split/Split";
import s from "../page.module.scss";
import p from "./inclusion.module.scss";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "inclusion", "inclusion");
}

export default async function InclusionPage({ params }: Props) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "inclusion" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const photos = t.raw("daily.photos") as { alt: string }[];
  const faqSection = t.raw("faq.items") as AccordionItem[];

  return (
    <>
      <PageHero
        variant="calm"
        crumbs={[{ label: nav("home"), href: "/" }, { label: nav("programs"), href: "/programmes" }, { label: t("hero.crumb") }]}
        crumbsLabel={nav("breadcrumbs")}
        eyebrow={t("hero.eyebrow")}
        title={t.rich("hero.title", rich)}
        lead={t("hero.lead")}
        actions={
          <>
            <Button href="/contact#message" arrow>
              {t("hero.cta")}
            </Button>
            <Button href="#visite" variant="ghost">
              {t("hero.secondary")}
            </Button>
          </>
        }
        image="inclusion-library"
        imageAlt={t("hero.alt")}
        imagePosition="50% 40%"
        imageTag={t("hero.tag")}
      />

      <Section>
        <SectionHead eyebrow={t("approach.eyebrow")} title={t.rich("approach.title", rich)} aside={t("approach.aside")} />
        <Grid cols={4}>
          {(t.raw("approach.items") as { icon: IconName; title: string; text: string }[]).map((i) => (
            <Card key={i.title} icon={i.icon} title={i.title}>
              <p>{i.text}</p>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section tone="white">
        <Split
          align="center"
          left={
            <>
              <Eyebrow>{t("visual.eyebrow")}</Eyebrow>
              <h2>{t.rich("visual.title", rich)}</h2>
              <p className={s.lead}>{t("visual.lead")}</p>
              <p className={s.muted}>{t("visual.p2")}</p>
            </>
          }
          right={<PictoSchedule steps={t.raw("visual.steps") as PictoStep[]} nowLabel={t("visual.nowLabel")} />}
        />
      </Section>

      <Section tone="default">
        <SectionHead eyebrow={t("arrival.eyebrow")} title={t.rich("arrival.title", rich)} aside={t("arrival.aside")} />
        <Grid cols={4} gap="small">
          {(t.raw("arrival.items") as { label: string; title: string; text: string }[]).map((i) => (
            <Card key={i.title} eyebrow={i.label} title={i.title}>
              <p>{i.text}</p>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section tone="white" id="visite">
        <Split
          ratio="even"
          left={
            <>
              <Eyebrow>{t("daily.eyebrow")}</Eyebrow>
              <h2>{t.rich("daily.title", rich)}</h2>
              <CheckList items={t.raw("daily.items") as string[]} />
              <Callout icon="shield" title={t("daily.callout.title")}>
                {t("daily.callout.text")}
              </Callout>
            </>
          }
          right={
            <>
              <div className={p.photos}>
                <div className={p.p1}>
                  <Media name="inclusion-coloring" alt={photos[0].alt} sizes="(min-width: 1024px) 25vw, 50vw" />
                </div>
                <div className={p.p2}>
                  <Media name="blocks" alt={photos[1].alt} position="50% 25%" sizes="(min-width: 1024px) 25vw, 50vw" />
                </div>
                <div className={p.p3}>
                  <Media name="inclusion-group" alt={photos[2].alt} sizes="(min-width: 1024px) 50vw, 100vw" />
                </div>
              </div>
              <DataTable caption={t("daily.caption")} columns={t.raw("daily.columns") as string[]} rows={t.raw("daily.rows") as string[][]} hourColumns={[1]} />
            </>
          }
        />
      </Section>

      <Section narrow>
        <SectionHead eyebrow={t("faq.eyebrow")} title={t.rich("faq.title", rich)} />
        <Accordion items={faqSection} openFirst />
      </Section>

      <PageCta
        locale={locale}
        title={t.rich("cta.title", rich)}
        text={t("cta.text")}
        whatsappLabel={t("cta.whatsapp")}
        whatsappMessage={t("cta.whatsappMessage")}
        secondary={{ href: "#visite", label: t("cta.visit") }}
      />
    </>
  );
}
