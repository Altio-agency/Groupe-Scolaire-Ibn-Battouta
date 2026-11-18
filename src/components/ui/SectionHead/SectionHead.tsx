import clsx from "clsx";
import type { ReactNode } from "react";
import s from "./SectionHead.module.scss";

// tone="light" is for dark bands (saffron-light text on deep green).
export function Eyebrow({ children, className, tone = "default" }: { children: ReactNode; className?: string; tone?: "default" | "light" }) {
  return <p className={clsx(s.eyebrow, tone === "light" && s.light, className)}>{children}</p>;
}

type SectionHeadProps = {
  eyebrow: string;
  title: ReactNode;
  /** Short supporting text on the right (desktop) or below (phone). */
  aside?: string;
  headingId?: string;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHead({ eyebrow, title, aside, headingId, as: Tag = "h2", className }: SectionHeadProps) {
  return (
    <div className={clsx(s.head, className)}>
      <div className={s.main}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Tag id={headingId} className={s.title}>
          {title}
        </Tag>
      </div>
      {aside ? <p className={s.aside}>{aside}</p> : null}
    </div>
  );
}
