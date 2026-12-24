import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Section/Section";
import { LanguageSwitch } from "../LanguageSwitch/LanguageSwitch";
import { Logo } from "../Logo/Logo";
import { NewsletterForm } from "./NewsletterForm";
import s from "./Footer.module.scss";

// The same footer on every page: contact, hours, social, newsletter with consent, legal links, language, portal.
export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const util = await getTranslations({ locale, namespace: "util" });
  const schoolLinks = [
    { href: "/ecole", label: nav("school") },
    { href: "/programmes", label: nav("programsOverview") },
    { href: "/robotique", label: nav("robotics") },
    { href: "/inclusion", label: nav("inclusion") },
    { href: "/international", label: nav("international") },
    { href: "/activites", label: nav("activities") },
    { href: "/admissions", label: nav("admissions") },
    { href: "/faq", label: nav("faq") },
  ] as const;
  const legal = [
    { href: "/confidentialite#confidentialite", label: t("privacy") },
    { href: "/confidentialite#cookies", label: t("cookies") },
    { href: "/confidentialite#accessibilite", label: t("accessibility") },
    { href: "/confidentialite#mentions", label: t("legalNotice") },
  ] as const;

  return (
    <footer className={s.footer}>
      <div className={s.tile} aria-hidden="true" />
      <Container>
        <div className={s.grid}>
          <div className={s.brand}>
            <Logo inverse expanded label={site.name} />
            <p className={s.about}>{t("about")}</p>
            <ul className={s.social} aria-label={t("social")}>
              {site.social.map((n) => (
                <li key={n.label}>
                  <a href={n.href} target="_blank" rel="noopener noreferrer" aria-label={n.label}>
                    {n.short}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label={t("school")}>
            <h2 className={s.heading}>{t("school")}</h2>
            <ul className={s.links}>
              {schoolLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className={s.heading}>{t("contact")}</h2>
            <ul className={s.links}>
              <li>{util("city")}</li>
              <li>
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <a href={`mailto:${site.emails.general}`}>{site.emails.general}</a>
              </li>
              <li>{t("hoursWeek")}</li>
              <li>{t("hoursSat")}</li>
              {site.portalUrl ? (
                <li>
                  <a href={site.portalUrl}>{t("portal")} →</a>
                </li>
              ) : null}
            </ul>
          </div>
          <div>
            <h2 className={s.heading}>{t("news")}</h2>
            <NewsletterForm />
            <p className={s.note}>{t("newsNote")}</p>
            <div className={s.lang}>
              <LanguageSwitch label={t("languages")} inverse />
            </div>
          </div>
        </div>
        <div className={s.bottom}>
          <p>{t("copyright")}</p>
          <nav aria-label={t("legalLabel")}>
            <ul>
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className={s.credit}>
          {t("demoCredit")}{" "}
          <a href="https://altioagency.com" target="_blank" rel="noopener">
            Altio
          </a>
        </p>
      </Container>
    </footer>
  );
}
