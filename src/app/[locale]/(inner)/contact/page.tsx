import { resolveLocale } from "@/lib/locale";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { getLeadForm } from "@/lib/forms";
import { pageMetadata } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { whatsappUrl } from "@/lib/whatsapp";
import { SchematicMap } from "@/components/blocks/Blocks";
import { LeadForm } from "@/components/forms/LeadForm/LeadForm";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { DataTable } from "@/components/ui/DataTable/DataTable";
import { Grid } from "@/components/ui/Grid/Grid";
import type { IconName } from "@/components/ui/Icon/Icon";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow, SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { Split } from "@/components/ui/Split/Split";
import s from "../page.module.scss";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "contact", "contact");
}

export default async function ContactPage({ params }: Props) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const common = await getTranslations({ locale, namespace: "common" });
  const form = await getLeadForm(locale, "contact");
  const who = t.raw("who.items") as { icon: IconName; title: string; text: string; email: keyof typeof site.emails }[];
  const map = t.raw("access.map") as { label: string; pin: string; street: string; sea: string };
  const cards = t.raw("access.cards") as { icon: IconName; title: string; text: string }[];

  return (
    <>
      <PageHero
        variant="plain"
        crumbs={[{ label: nav("home"), href: "/" }, { label: t("hero.crumb") }]}
        crumbsLabel={nav("breadcrumbs")}
        eyebrow={t("hero.eyebrow")}
        title={t.rich("hero.title", rich)}
        lead={t("hero.lead")}
        aside={
          <>
            <Button href={whatsappUrl(common("whatsappMessage"))} external variant="whatsapp" icon="whatsapp" block>
              {common("writeWhatsapp")}
            </Button>
            <Button href={site.phoneHref} variant="ghost" icon="phone" block>
              {site.phone}
            </Button>
          </>
        }
      />

      <Section>
        <Split
          ratio="left"
          left={
            <>
              <Eyebrow>{t("who.eyebrow")}</Eyebrow>
              <h2>{t.rich("who.title", rich)}</h2>
              <Grid cols={2} gap="small">
                {who.map((w) => (
                  <Card key={w.title} icon={w.icon} title={w.title}>
                    <p>{w.text}</p>
                    <a className={s.email} href={`mailto:${site.emails[w.email]}`}>
                      {site.emails[w.email]}
                    </a>
                  </Card>
                ))}
              </Grid>
              <Eyebrow className={s.topGap}>{t("hours.eyebrow")}</Eyebrow>
              <DataTable caption={t("hours.caption")} columns={t.raw("hours.columns") as string[]} rows={t.raw("hours.rows") as string[][]} hourColumns={[2]} />
              <p className={s.note}>{t("hours.note")}</p>
            </>
          }
          right={
            <div id="message">
              <LeadForm kind="contact" {...form} />
            </div>
          }
        />
      </Section>

      <Section tone="white" id="acces">
        <SectionHead eyebrow={t("access.eyebrow")} title={t.rich("access.title", rich)} aside={t("access.aside")} />
        <Split
          ratio="left"
          left={<SchematicMap label={map.label} pinLabel={map.pin} street={map.street} sea={map.sea} />}
          right={
            <div className={s.stack}>
              {cards.map((c) => (
                <Card key={c.title} icon={c.icon} title={c.title} compact>
                  <p>{c.text}</p>
                </Card>
              ))}
            </div>
          }
        />
      </Section>
    </>
  );
}
