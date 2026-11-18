import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { Header, type NavItem } from "../Header/Header";
import { LanguageSwitch } from "../LanguageSwitch/LanguageSwitch";
import { Logo } from "../Logo/Logo";
import { Footer } from "../Footer/Footer";
import { WhatsAppFloat } from "../WhatsAppFloat/WhatsAppFloat";
import { CookieBanner } from "../CookieBanner/CookieBanner";
import { OpenNow } from "../OpenNow/OpenNow";
import { ScrollReveal } from "../ScrollReveal/ScrollReveal";
import s from "./SiteChrome.module.scss";

type SiteChromeProps = { locale: Locale; children: React.ReactNode };

// Skip link, utility bar, header, main, footer, WhatsApp button and cookie banner for every page.
export async function SiteChrome({ locale, children }: SiteChromeProps) {
  const nav = await getTranslations({ locale, namespace: "nav" });
  const util = await getTranslations({ locale, namespace: "util" });

  const items: NavItem[] = [
    { href: "/", label: nav("home") },
    { href: "/ecole", label: nav("school") },
    {
      href: "/programmes",
      label: nav("programs"),
      children: [
        { href: "/programmes", label: nav("programsOverview") },
        { href: "/robotique", label: nav("robotics") },
        { href: "/inclusion", label: nav("inclusion") },
      ],
    },
    {
      href: "/international",
      label: nav("international"),
      children: [
        { href: "/international", label: nav("intlOverview") },
        { href: "/international/france", label: nav("france") },
        { href: "/international/royaume-uni", label: nav("uk") },
        { href: "/international/allemagne", label: nav("germany") },
      ],
    },
    { href: "/activites", label: nav("activities") },
    { href: "/admissions", label: nav("admissions") },
    { href: "/contact", label: nav("contact") },
  ];

  return (
    <>
      <a className="skip-link" href="#main">
        {nav("skip")}
      </a>
      <div className={s.util}>
        <div className={s.utilInner}>
          <p className={s.utilInfo}>
            <b>{util("city")}</b>
            <span className={s.utilMore}>
              {" · "}
              {util("hours")} <OpenNow openLabel={util("open")} closedLabel={util("closed")} />
            </span>
          </p>
          <div className={s.utilRight}>
            {site.portalUrl ? <a href={site.portalUrl}>{util("portal")}</a> : null}
            <a className={s.utilPhone} href={site.phoneHref}>
              {site.phone}
            </a>
            <LanguageSwitch label={nav("languageLabel")} />
          </div>
        </div>
      </div>
      <Header
        logo={<Logo label={`${site.name}, ${nav("home")}`} />}
        items={items}
        cta={{ href: "/admissions#demande", label: nav("requestAdmission") }}
        labels={{ menu: nav("openMenu"), close: nav("closeMenu"), main: nav("main") }}
        switcher={<LanguageSwitch label={nav("languageLabel")} />}
      />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <ScrollReveal />
      <Footer locale={locale} />
      <WhatsAppFloat locale={locale} />
      <CookieBanner />
    </>
  );
}
