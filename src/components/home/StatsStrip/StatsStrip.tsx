import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Section/Section";
import s from "./StatsStrip.module.scss";

type Stat = { value: string; label: string };

// Numbers are SAMPLE figures (see the note). The strip hides itself if the school removes all of them.
export async function StatsStrip({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home.stats" });
  const items = t.raw("items") as Stat[];
  if (!items.length) return null;
  return (
    <section className={s.strip} aria-label={t("label")}>
      <Container>
        <ul className={s.list}>
          {items.map((i) => (
            <li key={i.label}>
              <b>{i.value}</b>
              <span>{i.label}</span>
            </li>
          ))}
        </ul>
        <p className={s.note}>{t("note")}</p>
      </Container>
    </section>
  );
}
