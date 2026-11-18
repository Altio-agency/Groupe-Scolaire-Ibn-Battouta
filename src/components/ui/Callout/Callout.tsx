import clsx from "clsx";
import type { ReactNode } from "react";
import { Icon, type IconName } from "../Icon/Icon";
import s from "./Callout.module.scss";

export function Callout({ icon, title, children, className }: { icon: IconName; title: string; children: ReactNode; className?: string }) {
  return (
    <aside className={clsx(s.callout, className)}>
      <div className={s.icon}>
        <Icon name={icon} size={22} />
      </div>
      <div>
        <p className={s.title}>{title}</p>
        <div className={s.text}>{children}</div>
      </div>
    </aside>
  );
}

export type Fact = { label: string; value: string };

// Key facts box (levels, language, certificate, rhythm...).
export function FactsList({ items }: { items: Fact[] }) {
  return (
    <dl className={s.facts}>
      {items.map((f) => (
        <div key={f.label} className={s.fact}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
