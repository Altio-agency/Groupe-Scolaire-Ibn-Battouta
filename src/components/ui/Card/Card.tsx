import clsx from "clsx";
import type { ReactNode } from "react";
import { Icon, type IconName } from "../Icon/Icon";
import { Media } from "../Media/Media";
import type { ImageName } from "@/lib/images";
import s from "./Card.module.scss";

type CardProps = {
  title?: string;
  /** Heading level to keep the document outline logical. */
  as?: "h2" | "h3" | "h4";
  icon?: IconName;
  eyebrow?: string;
  center?: boolean;
  compact?: boolean;
  className?: string;
  children?: ReactNode;
};

export function Card({ title, as: Tag = "h3", icon, eyebrow, center, compact, className, children }: CardProps) {
  return (
    <article className={clsx(s.card, center && s.center, compact && s.compact, className)}>
      {icon ? (
        <div className={s.icon}>
          <Icon name={icon} size={22} />
        </div>
      ) : null}
      {eyebrow ? <p className={s.eyebrow}>{eyebrow}</p> : null}
      {title ? <Tag className={s.title}>{title}</Tag> : null}
      {children ? <div className={s.body}>{children}</div> : null}
    </article>
  );
}

type PhotoCardProps = {
  image: ImageName;
  alt: string;
  position?: string;
  tags?: string[];
  title: string;
  as?: "h2" | "h3" | "h4";
  className?: string;
  children?: ReactNode;
};

export function PhotoCard({ image, alt, position, tags, title, as: Tag = "h3", className, children }: PhotoCardProps) {
  return (
    <article className={clsx(s.card, s.photoCard, className)}>
      <div className={s.photo}>
        <Media name={image} alt={alt} position={position} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
      </div>
      <div className={s.photoBody}>
        {tags?.length ? (
          <ul className={s.tags}>
            {tags.map((tag, i) => (
              <li key={tag} className={i === 0 ? s.tagHl : undefined}>
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        <Tag className={s.title}>{title}</Tag>
        <div className={s.body}>{children}</div>
      </div>
    </article>
  );
}
