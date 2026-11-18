import clsx from "clsx";
import s from "./Steps.module.scss";

export type StepItem = { title: string; text: string };

// Numbered route: a dotted line links the circles (the "route" motif of the brand).
export function Steps({ items, className }: { items: StepItem[]; className?: string }) {
  return (
    <ol className={clsx(s.steps, className)}>
      {items.map((item, i) => (
        <li key={item.title} className={s.step}>
          <span className={s.number} aria-hidden="true">
            {i + 1}
          </span>
          <div>
            <h3 className={s.title}>{item.title}</h3>
            <p className={s.text}>{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export type TimelineItem = { when: string; title: string; text: string };

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className={s.timeline}>
      {items.map((item) => (
        <li key={item.when} className={s.timelineItem}>
          <small className={s.when}>{item.when}</small>
          <h3 className={s.title}>{item.title}</h3>
          <p className={s.text}>{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
