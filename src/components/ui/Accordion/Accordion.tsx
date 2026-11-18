"use client";

import clsx from "clsx";
import { useId, useState } from "react";
import s from "./Accordion.module.scss";

export type AccordionItem = { q: string; a: string };

// Accessible disclosure list: buttons with aria-expanded, one or several open at once.
export function Accordion({ items, openFirst = false }: { items: AccordionItem[]; openFirst?: boolean }) {
  const base = useId();
  const [open, setOpen] = useState<Set<number>>(openFirst ? new Set([0]) : new Set());
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className={s.list}>
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const panelId = `${base}-panel-${i}`;
        return (
          <div key={item.q} className={clsx(s.item, isOpen && s.isOpen)}>
            <h3 className={s.heading}>
              <button type="button" className={s.trigger} aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggle(i)}>
                <span>{item.q}</span>
                <span className={s.icon} aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} role="region" hidden={!isOpen} className={s.panel}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
