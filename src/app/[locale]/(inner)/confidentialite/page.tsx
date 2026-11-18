import { resolveLocale } from "@/lib/locale";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { Section } from "@/components/ui/Section/Section";
import s from "./legal.module.scss";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "confidentialite", "privacy");
}

type Block = { h: string; p?: string[]; list?: string[] };
type LegalSection = { id: string; title: string; blocks: Block[] };

// Template legal text with [bracketed] placeholders and a visible notice. Not legal advice.
export default async function PrivacyPage({ params }: Props) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "privacy" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const sections = t.raw("sections") as LegalSection[];

  return (
    <>
      <PageHero
        variant="plain"
        crumbs={[{ label: nav("home"), href: "/" }, { label: t("hero.crumb") }]}
        crumbsLabel={nav("breadcrumbs")}
        eyebrow={t("hero.eyebrow")}
        title={t.rich("hero.title", rich)}
        lead={t("hero.lead")}
      />
      <Section>
        <p className={s.notice} role="note">
          {t("notice")}
        </p>
        <div className={s.layout}>
          <nav className={s.toc} aria-label={t("tocLabel")}>
            <p>{t("tocLabel")}</p>
            <ol>
              {sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`}>{sec.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className={s.prose}>
            {sections.map((sec) => (
              <section key={sec.id} id={sec.id} aria-labelledby={`${sec.id}-title`}>
                <h2 id={`${sec.id}-title`}>{sec.title}</h2>
                {sec.blocks.map((b) => (
                  <div key={b.h}>
                    <h3>{b.h}</h3>
                    {b.p?.map((para) => <p key={para}>{para}</p>)}
                    {b.list ? (
                      <ul>
                        {b.list.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
