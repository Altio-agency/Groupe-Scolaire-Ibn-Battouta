import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { rich } from "@/lib/rich";
import { raw } from "@/lib/raw";
import { Link } from "@/i18n/navigation";
import type { ImageName } from "@/lib/images";
import { Icon } from "@/components/ui/Icon/Icon";
import { Media } from "@/components/ui/Media/Media";
import { Section } from "@/components/ui/Section/Section";
import { SectionHead } from "@/components/ui/SectionHead/SectionHead";
import s from "./Spotlight.module.scss";

type Feature = { badge: string; title: string; text: string; tags: string[]; cta: string; alt: string };

function FeatureCard({ f, image, href, position }: { f: Feature; image: ImageName; href: string; position: string }) {
  return (
    <article className={s.feat}>
      <div className={s.bg}>
        <Media name={image} alt={f.alt} position={position} sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
      <div className={s.inner}>
        <span className={s.badge}>{f.badge}</span>
        <h3>{f.title}</h3>
        <p>{f.text}</p>
        <ul className={s.tags}>
          {f.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <Link href={href} className={s.more}>
          {f.cta} <Icon name="arrow" size={16} />
        </Link>
      </div>
    </article>
  );
}

// Two things that set this school apart: robotics from age 6 and the inclusion programme.
export async function Spotlight({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home.spotlight" });
  return (
    <Section aria-labelledby="spotlight-title">
      <SectionHead eyebrow={t("eyebrow")} title={t.rich("title", rich)} aside={t("aside")} headingId="spotlight-title" />
      <div className={s.duo}>
        <FeatureCard f={raw<Feature>(t, "robotics")} image="robotics-kids" href="/robotique" position="50% 30%" />
        <FeatureCard f={raw<Feature>(t, "inclusion")} image="inclusion-library" href="/inclusion" position="50% 40%" />
      </div>
    </Section>
  );
}
