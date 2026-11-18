import { resolveLocale } from "@/lib/locale";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getLeadForm } from "@/lib/forms";
import { pageMetadata } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { whatsappUrl } from "@/lib/whatsapp";
import { Link } from "@/i18n/navigation";
import { LeadForm } from "@/components/forms/LeadForm/LeadForm";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion/Accordion";
import { Button } from "@/components/ui/Button/Button";
import { Callout, FactsList, type Fact } from "@/components/ui/Callout/Callout";
import { DataTable } from "@/components/ui/DataTable/DataTable";
import { CheckList } from "@/components/ui/List/List";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow, SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { Split } from "@/components/ui/Split/Split";
import { Steps, type StepItem } from "@/components/ui/Steps/Steps";
import s from "../page.module.scss";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "admissions", "admissions");
}

export default async function AdmissionsPage({ params }: Props) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "admissions" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const form = await getLeadForm(locale, "admission");
  const callout = t.raw("docs.callout") as { title: string; text: string; link: string };

  return (
    <>
      <PageHero
        variant="split"
        crumbs={[{ label: nav("home"), href: "/" }, { label: t("hero.crumb") }]}
        crumbsLabel={nav("breadcrumbs")}
        eyebrow={t("hero.eyebrow")}
        title={t.rich("hero.title", rich)}
        lead={t("hero.lead")}
        actions={
          <>
            <Button href="#demande" arrow>
              {t("hero.cta")}
            </Button>
            <Button href={whatsappUrl(form.whatsappMessage)} external variant="whatsapp" icon="whatsapp">
              {t("hero.whatsapp")}
            </Button>
          </>
        }
        image="parent-child"
        imageAlt={t("hero.alt")}
        imagePosition="50% 40%"
        imageShape="arch"
      />

      <Section tone="white">
        <Split
          left={
            <>
              <Eyebrow>{t("path.eyebrow")}</Eyebrow>
              <h2>{t.rich("path.title", rich)}</h2>
              <Steps items={t.raw("path.steps") as StepItem[]} />
            </>
          }
          right={
            <>
              <Eyebrow>{t("docs.eyebrow")}</Eyebrow>
              <h2>{t.rich("docs.title", rich)}</h2>
              <CheckList items={t.raw("docs.items") as string[]} />
              <p className={s.note}>{t("docs.note")}</p>
              <Callout icon="heart" title={callout.title}>
                <p>{callout.text}</p>{" "}
                <Link href="/inclusion" className={s.link}>
                  {callout.link}
                </Link>
              </Callout>
            </>
          }
        />
      </Section>

      <Section>
        <SectionHead eyebrow={t("dates.eyebrow")} title={t.rich("dates.title", rich)} aside={t("dates.aside")} />
        <Split
          ratio="right"
          left={<DataTable caption={t("dates.caption")} columns={t.raw("dates.columns") as string[]} rows={t.raw("dates.rows") as string[][]} hourColumns={[1]} />}
          right={<FactsList items={t.raw("dates.facts") as Fact[]} />}
        />
      </Section>

      <Section tone="sand" id="demande">
        <Split
          ratio="right"
          left={
            <>
              <Eyebrow>{t("request.eyebrow")}</Eyebrow>
              <h2>{t.rich("request.title", rich)}</h2>
              <p className={s.lead}>{t("request.lead")}</p>
              <CheckList items={t.raw("request.list") as string[]} />
            </>
          }
          right={<LeadForm kind="admission" {...form} />}
        />
      </Section>

      <Section narrow>
        <SectionHead eyebrow={t("faq.eyebrow")} title={t.rich("faq.title", rich)} />
        <Accordion items={t.raw("faq.items") as AccordionItem[]} openFirst />
      </Section>
    </>
  );
}
