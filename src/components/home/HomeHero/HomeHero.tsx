import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { rich } from "@/lib/rich";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button/Button";
import { Container } from "@/components/ui/Section/Section";
import { Eyebrow } from "@/components/ui/SectionHead/SectionHead";
import { Media } from "@/components/ui/Media/Media";
import s from "./HomeHero.module.scss";

// First screen: one promise, one main action (admission), WhatsApp as the human fallback, and the route motif.
export async function HomeHero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home.hero" });
  const common = await getTranslations({ locale, namespace: "common" });
  const util = await getTranslations({ locale, namespace: "util" });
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
          <p className={s.place}>
            <span className={s.dot} aria-hidden="true" />
            {util("city")}
          </p>
        </div>
        <div className={s.photo}>
          <div className={s.art}>
            <Media name="hero-learning" alt={t("imageAlt")} priority sizes="(min-width: 1024px) 45vw, 90vw" />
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
