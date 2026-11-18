import { resolveLocale } from "@/lib/locale";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { PageCta } from "@/components/blocks/PageCta";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion/Accordion";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { Section } from "@/components/ui/Section/Section";
import s from "./faq.module.scss";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "faq", "faq");
}

type Topic = { id: string; title: string; items: AccordionItem[] };

export default async function FaqPage({ params }: Props) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "faq" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const topics = t.raw("topics") as Topic[];

  // FAQPage structured data: every question and answer on the page.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: topics.flatMap((tp) => tp.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } }))),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        variant="plain"
        crumbs={[{ label: nav("home"), href: "/" }, { label: t("hero.crumb") }]}
        crumbsLabel={nav("breadcrumbs")}
        eyebrow={t("hero.eyebrow")}
        title={t.rich("hero.title", rich)}
        lead={t("hero.lead")}
      />

      <Section>
        <div className={s.layout}>
          <nav className={s.toc} aria-label={t("topicsLabel")}>
            <p>{t("topicsLabel")}</p>
            <ul>
              {topics.map((tp) => (
                <li key={tp.id}>
                  <a href={`#${tp.id}`}>{tp.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={s.topics}>
            {topics.map((tp) => (
              <section key={tp.id} id={tp.id} aria-labelledby={`${tp.id}-title`} className={s.topic}>
                <h2 id={`${tp.id}-title`}>{tp.title}</h2>
                <Accordion items={tp.items} openFirst={tp.id === "admissions" || tp.id === "vie"} />
              </section>
            ))}
          </div>
        </div>
      </Section>

      <PageCta locale={locale} title={t.rich("cta.title", rich)} text={t("cta.text")} secondary={{ href: "/contact", label: t("cta.contact") }} />
    </>
  );
}
