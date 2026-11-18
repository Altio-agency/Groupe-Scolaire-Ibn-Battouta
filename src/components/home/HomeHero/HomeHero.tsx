import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { rich } from "@/lib/rich";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button/Button";
import { Media } from "@/components/ui/Media/Media";
import { Container } from "@/components/ui/Section/Section";
import { Eyebrow } from "@/components/ui/SectionHead/SectionHead";
import s from "./HomeHero.module.scss";

// First screen: one promise, one main action (admission), WhatsApp as the human fallback, and the route motif.
export async function HomeHero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home.hero" });
  const common = await getTranslations({ locale, namespace: "common" });
  const stops = ["Paris", "London", "Berlin"] as const;
  return (
    <section className={s.hero} aria-labelledby="home-title">
      <Container className={s.grid}>
        <div className={s.copy}>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h1 id="home-title" className={s.title}>
            {t("title1")}
            <br />
            {t.rich("title2", rich)}
          </h1>
          <p className={s.lead}>{t("lead")}</p>
          <div className={s.actions}>
            <Button href="/admissions#demande" arrow>
              {common("requestAdmission")}
            </Button>
            <Button href={whatsappUrl(common("whatsappMessage"))} external variant="whatsapp" icon="whatsapp">
              {common("writeWhatsapp")}
            </Button>
          </div>
          <p className={`ar ${s.arabic}`} lang="ar">
            {site.arabicTagline}
          </p>
          <ol className={s.route} aria-label={t("routeLabel")}>
            <li className={s.origin}>
              <span className={s.dot} />
              {site.city}
            </li>
            {stops.map((stop) => (
              <li key={stop} className={s.stop}>
                <span className={s.line} />
                <i />
                {t(`route.${stop}`)}
              </li>
            ))}
          </ol>
        </div>
        <div className={s.photo}>
          <div className={s.frame}>
            <div className={s.wall}>
              <Media name="hero-tangier" alt={t("imageAlt")} priority position="50% 45%" sizes="(min-width: 1024px) 42vw, 90vw" />
            </div>
          </div>
          <p className={s.chip}>{t("chip")}</p>
          <div className={s.card}>
            <small>{t("cardLabel")}</small>
            <b>{t("cardTitle")}</b>
            <span>{t("cardText")}</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
