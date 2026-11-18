import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { rich } from "@/lib/rich";
import { COUNTRIES } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button/Button";
import { Icon } from "@/components/ui/Icon/Icon";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow } from "@/components/ui/SectionHead/SectionHead";
import { DotList } from "@/components/ui/List/List";
import s from "./InternationalBand.module.scss";

type Country = { code: string; name: string; items: string[]; link: string };

// Dark band: Tanger and three dotted routes (France, UK, Germany), then one card per country.
export async function InternationalBand({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home.intl" });
  const countries = t.raw("countries") as Country[];
  return (
    <Section tone="dark" aria-labelledby="intl-title">
      <div className={s.top}>
        <div className={s.copy}>
          <Eyebrow tone="light">{t("eyebrow")}</Eyebrow>
          <h2 id="intl-title">{t.rich("title", rich)}</h2>
          <p className={s.lead}>{t("lead")}</p>
          <Button href="/international" variant="light" arrow>
            {t("cta")}
          </Button>
        </div>
        <svg className={s.map} viewBox="0 0 560 300" fill="none" role="img" aria-label={t("mapLabel")}>
          <g stroke="#F0B556" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round">
            <path d="M110 250 C 150 150, 250 100, 360 70" />
            <path d="M110 250 C 130 120, 220 60, 290 30" />
            <path d="M110 250 C 240 220, 400 160, 470 110" />
          </g>
          <g fill="#0E3B2E" stroke="#fff" strokeWidth="2.5">
            <circle cx="360" cy="70" r="9" />
            <circle cx="290" cy="30" r="9" />
            <circle cx="470" cy="110" r="9" />
          </g>
          <circle cx="110" cy="250" r="22" fill="#D8912A" opacity=".25" />
          <circle cx="110" cy="250" r="11" fill="#F0B556" />
          <g fontFamily="var(--font-jakarta), sans-serif" fontWeight="700" fontSize="17" fill="#fff">
            <text x="82" y="288">{t("map.tanger")}</text>
            <text x="374" y="62">{t("map.paris")}</text>
            <text x="196" y="36">{t("map.london")}</text>
            <text x="484" y="104">{t("map.berlin")}</text>
          </g>
        </svg>
      </div>
      <ul className={s.cards}>
        {countries.map((c, i) => (
          <li key={c.code} className={s.card}>
            <span className={s.code}>{c.code}</span>
            <h3>{c.name}</h3>
            <DotList items={c.items} className={s.items} />
            <Link href={`/international/${COUNTRIES[i]}`} className={s.more}>
              {c.link} <Icon name="arrow" size={16} />
            </Link>
          </li>
        ))}
      </ul>
      <p className={s.note}>{t("note")}</p>
    </Section>
  );
}
