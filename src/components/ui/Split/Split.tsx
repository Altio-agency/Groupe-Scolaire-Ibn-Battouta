import clsx from "clsx";
import type { ReactNode } from "react";
import s from "./Split.module.scss";

type SplitProps = {
  left: ReactNode;
  right: ReactNode;
  /** "left" = wider first column, "right" = wider second column. */
  ratio?: "even" | "left" | "right";
  align?: "start" | "center";
  className?: string;
};

// Two columns on desktop, stacked on phones and tablets (first block first).
export function Split({ left, right, ratio = "even", align = "start", className }: SplitProps) {
  return (
    <div data-stagger className={clsx(s.split, s[ratio], align === "center" && s.center, className)}>
      <div data-dir="left" className={s.col}>
        {left}
      </div>
      <div data-dir="right" className={s.col}>
        {right}
      </div>
    </div>
  );
}
