import clsx from "clsx";
import type { ReactNode } from "react";
import s from "./Section.module.scss";

type SectionProps = {
  tone?: "default" | "white" | "sand" | "dark";
  id?: string;
  /** Narrow centred column (FAQ-style content). */
  narrow?: boolean;
  /** Remove the vertical padding (the section supplies its own). */
  flush?: boolean;
  className?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
};

export function Container({ narrow, className, children }: { narrow?: boolean; className?: string; children: ReactNode }) {
  return <div data-reveal-group className={clsx(s.container, narrow && s.narrow, className)}>
      {children}
    </div>;
}

export function Section({ tone = "default", id, narrow, flush, className, children, ...aria }: SectionProps) {
  return (
    <section id={id} className={clsx(s.section, s[tone], flush && s.flush, className)} {...aria}>
      <Container narrow={narrow}>{children}</Container>
    </section>
  );
}
