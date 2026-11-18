import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { rich } from "@/lib/rich";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon/Icon";
import { Section } from "@/components/ui/Section/Section";
import { SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { Tags } from "@/components/ui/List/List";
import s from "./LevelPath.module.scss";

type Level = { id: string; age: string; name: string; text: string; tags: string[] };

// Four levels as one road, each stop a little lower than the last: a journey, not four equal cards.
export async function LevelPath({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home.levels" });
  const levels = t.raw("items") as Level[];
  return (
    <Section aria-labelledby="levels-title">
      <SectionHead eyebrow={t("eyebrow")} title={t.rich("title", rich)} aside={t("aside")} headingId="levels-title" />
      <ol className={s.path}>
        {levels.map((l, i) => (
          <li key={l.id} className={s.stop}>
            <span className={s.pin} aria-hidden="true">
              {i + 1}
            </span>
            <div className={s.body}>
              <small>{l.age}</small>
              <h3>{l.name}</h3>
              <p>{l.text}</p>
              <Tags items={l.tags} />
              <Link href={`/programmes#${l.id}`} className={s.more}>
                {t("seeLevel")} <Icon name="arrow" size={16} />
                <span className="sr-only"> : {l.name}</span>
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
