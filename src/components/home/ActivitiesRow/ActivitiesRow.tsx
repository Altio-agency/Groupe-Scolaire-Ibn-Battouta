import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { rich } from "@/lib/rich";
import { Media } from "@/components/ui/Media/Media";
import { Section } from "@/components/ui/Section/Section";
import { SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { Button } from "@/components/ui/Button/Button";
import s from "./ActivitiesRow.module.scss";

export async function ActivitiesRow({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home.activities" });
  const chips = t.raw("chips") as string[];
  return (
    <Section aria-labelledby="activities-title">
      <SectionHead eyebrow={t("eyebrow")} title={t.rich("title", rich)} aside={t("aside")} headingId="activities-title" />
      <div className={s.row}>
        <figure className={s.a1}>
          <Media name="football" alt={t("alt.sport")} position="50% 40%" sizes="(min-width: 1024px) 38vw, 100vw" />
          <figcaption>{t("caption.sport")}</figcaption>
        </figure>
        <figure className={s.a2}>
          <Media name="girl-laptop" alt={t("alt.digital")} position="62% 50%" sizes="(min-width: 1024px) 28vw, 50vw" />
          <figcaption>{t("caption.digital")}</figcaption>
        </figure>
        <figure className={s.a3}>
          <Media name="students" alt={t("alt.projects")} position="45% 50%" sizes="(min-width: 1024px) 28vw, 50vw" />
          <figcaption>{t("caption.projects")}</figcaption>
        </figure>
      </div>
      <ul className={s.chips}>
        {chips.map((c, i) => (
          <li key={c} className={i === 0 ? s.hl : undefined}>
            {c}
          </li>
        ))}
      </ul>
      <Button href="/activites" variant="ghost" arrow className={s.cta}>
        {t("cta")}
      </Button>
    </Section>
  );
}
