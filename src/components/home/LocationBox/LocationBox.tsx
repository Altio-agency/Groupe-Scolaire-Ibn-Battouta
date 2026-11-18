import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { Button } from "@/components/ui/Button/Button";
import { Media } from "@/components/ui/Media/Media";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow } from "@/components/ui/SectionHead/SectionHead";
import { OpenNow } from "@/components/layout/OpenNow/OpenNow";
import s from "./LocationBox.module.scss";

export async function LocationBox({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home.location" });
  const util = await getTranslations({ locale, namespace: "util" });
  return (
    <Section aria-labelledby="loc-title">
      <div className={s.box}>
        <div className={s.info}>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 id="loc-title">{t("title")}</h2>
          <dl>
            <div>
              <dt>{t("address")}</dt>
              <dd>{util("city")}, {t("country")}</dd>
            </div>
            <div>
              <dt>{t("hours")}</dt>
              <dd>
                <b>{t("weekdays")}</b> 08:00–17:30 <OpenNow openLabel={util("open")} closedLabel={util("closed")} />
                <br />
                <b>{t("saturday")}</b> 09:00–13:00
              </dd>
            </div>
            <div>
              <dt>{t("phone")}</dt>
              <dd>
                <a href={site.phoneHref}>{site.phone}</a>
              </dd>
            </div>
          </dl>
          <Button href="/contact#acces" variant="ghost" arrow>
            {t("directions")}
          </Button>
        </div>
        <div className={s.photo}>
          <Media name="spartel" alt={t("alt")} position="50% 50%" sizes="(min-width: 1024px) 60vw, 100vw" />
          <p className={s.pin}>
            {site.shortName}
            <small>{util("city")}</small>
          </p>
        </div>
      </div>
    </Section>
  );
}
