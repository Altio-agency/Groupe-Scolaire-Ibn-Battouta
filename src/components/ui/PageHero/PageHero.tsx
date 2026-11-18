import clsx from "clsx";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import type { ImageName } from "@/lib/images";
import { Media } from "../Media/Media";
import { Container } from "../Section/Section";
import { Eyebrow } from "../SectionHead/SectionHead";
import s from "./PageHero.module.scss";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, label }: { items: Crumb[]; label: string }) {
  return (
    <nav aria-label={label} className={s.crumbs}>
      <ol>
        {items.map((c, i) => (
          <li key={c.label}>
            {c.href && i < items.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current={i === items.length - 1 ? "page" : undefined}>{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type PageHeroProps = {
  variant: "split" | "band" | "plain" | "calm";
  crumbs: Crumb[];
  crumbsLabel: string;
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  actions?: ReactNode;
  /** Extra row under the actions (chips, level links). */
  extra?: ReactNode;
  /** Right-hand block on plain/calm heroes (callout, buttons, search). */
  aside?: ReactNode;
  image?: ImageName;
  imageAlt?: string;
  imagePosition?: string;
  imageShape?: "arch" | "rounded";
  /** Small white label on the photo (split hero). */
  imageTag?: string;
};

// Four hero layouts so that pages do not share one rhythm: split (text + photo), band (full-width photo),
// plain (sand, text + aside) and calm (green-white wash, for the inclusion page).
export function PageHero(p: PageHeroProps) {
  const text = (
    <div className={s.text}>
      <Breadcrumbs items={p.crumbs} label={p.crumbsLabel} />
      <Eyebrow>{p.eyebrow}</Eyebrow>
      <h1 className={s.title}>{p.title}</h1>
      {p.lead ? <p className={s.lead}>{p.lead}</p> : null}
      {p.actions ? <div className={s.actions}>{p.actions}</div> : null}
      {p.extra ? <div className={s.extra}>{p.extra}</div> : null}
    </div>
  );

  if (p.variant === "band" && p.image) {
    return (
      <header className={clsx(s.hero, s.band)}>
        <div className={s.bandBg}>
          <Media name={p.image} alt={p.imageAlt ?? ""} priority position={p.imagePosition} sizes="100vw" />
        </div>
        <Container>{text}</Container>
      </header>
    );
  }

  if (p.variant === "split" && p.image) {
    return (
      <header className={clsx(s.hero, s.split)}>
        <Container className={s.splitGrid}>
          {text}
          <div className={clsx(s.pic, p.imageShape === "arch" && s.arch)}>
            <Media name={p.image} alt={p.imageAlt ?? ""} priority position={p.imagePosition} />
            {p.imageTag ? <span className={s.imageTag}>{p.imageTag}</span> : null}
          </div>
        </Container>
      </header>
    );
  }

  return (
    <header className={clsx(s.hero, p.variant === "calm" ? s.calm : s.plain)}>
      <Container className={s.plainGrid}>
        {text}
        {p.image ? (
          <div className={s.calmPic}>
            <Media name={p.image} alt={p.imageAlt ?? ""} priority position={p.imagePosition} />
            {p.imageTag ? <span className={s.imageTag}>{p.imageTag}</span> : null}
          </div>
        ) : p.aside ? (
          <div className={s.aside}>{p.aside}</div>
        ) : null}
      </Container>
    </header>
  );
}
