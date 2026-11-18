import { getLocale, getTranslations } from "next-intl/server";
import { rich } from "@/lib/rich";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button/Button";
import { Link } from "@/i18n/navigation";
import s from "./not-found.module.scss";

// Localised 404 with the route motif: a dotted road that stops at a cross.
export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "notFound" });
  const common = await getTranslations({ locale, namespace: "common" });
  const links = t.raw("links") as string[];
  const hrefs = ["/programmes", "/robotique", "/admissions", "/contact", "/faq"] as const;
  return (
    <section className={s.wrap}>
      <p className={s.big}>
        4<i>0</i>4
      </p>
      <div className={s.route} aria-hidden="true">
        <span className={s.dot} />
        <span className={s.line} />
        <span className={s.cross}>✕</span>
        <span className={s.lineFaded} />
        <span className={s.dotFaded} />
      </div>
      <h1>{t.rich("title", rich)}</h1>
      <p className={s.text}>{t("text")}</p>
      <div className={s.actions}>
        <Button href="/" arrow>
          {t("home")}
        </Button>
        <Button href={whatsappUrl(common("whatsappMessage"))} external variant="whatsapp" icon="whatsapp">
          {common("writeWhatsapp")}
        </Button>
      </div>
      <ul className={s.links}>
        {links.map((l, i) => (
          <li key={l}>
            <Link href={hrefs[i]}>{l}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
