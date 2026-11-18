import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { rich } from "@/lib/rich";
import { Icon, type IconName } from "@/components/ui/Icon/Icon";
import { Media } from "@/components/ui/Media/Media";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow } from "@/components/ui/SectionHead/SectionHead";
import s from "./Facilities.module.scss";

type Item = { icon: IconName; title: string; text: string };

// Text on the left, photo mosaic on the right (first tile cropped as a horseshoe arch).
export async function Facilities({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home.facilities" });
  const items = t.raw("items") as Item[];
  return (
    <Section tone="white" aria-labelledby="facilities-title">
      <div className={s.grid}>
        <div className={s.copy}>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 id="facilities-title">{t.rich("title", rich)}</h2>
          <p className={s.lead}>{t("lead")}</p>
          <ul className={s.list}>
            {items.map((i) => (
              <li key={i.title}>
                <span className={s.icon}>
                  <Icon name={i.icon} size={22} />
                </span>
                <div>
                  <b>{i.title}</b>
                  <span>{i.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.mosaic}>
          <figure className={s.m1}>
            <Media name="zellige-fountain" alt={t("alt.zellige")} position="50% 40%" sizes="(min-width: 1024px) 28vw, 60vw" />
            <figcaption>{t("caption.heritage")}</figcaption>
          </figure>
          <figure className={s.m2}>
            <Media name="library" alt={t("alt.library")} sizes="(min-width: 1024px) 22vw, 40vw" />
            <figcaption>{t("caption.library")}</figcaption>
          </figure>
          <figure className={s.m3}>
            <Media name="classroom" alt={t("alt.classroom")} sizes="(min-width: 1024px) 22vw, 40vw" />
            <figcaption>{t("caption.classroom")}</figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}
