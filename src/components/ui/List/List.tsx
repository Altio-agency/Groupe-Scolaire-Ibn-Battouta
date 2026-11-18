import clsx from "clsx";
import s from "./List.module.scss";

type ListProps = { items: string[]; className?: string };

// Check list: what the child learns, documents to bring.
export function CheckList({ items, className }: ListProps) {
  return (
    <ul className={clsx(s.list, s.check, className)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// Dotted list: a short route-style bullet used on dark and light backgrounds.
export function DotList({ items, className }: ListProps) {
  return (
    <ul className={clsx(s.list, s.dots, className)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Tags({ items, highlight, className }: { items: string[]; highlight?: string[]; className?: string }) {
  return (
    <ul className={clsx(s.tags, className)}>
      {items.map((item) => (
        <li key={item} className={highlight?.includes(item) ? s.tagHl : undefined}>
          {item}
        </li>
      ))}
    </ul>
  );
}
