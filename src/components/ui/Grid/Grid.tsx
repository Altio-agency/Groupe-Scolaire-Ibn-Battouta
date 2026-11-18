import clsx from "clsx";
import type { ReactNode } from "react";
import s from "./Grid.module.scss";

type GridProps = {
  /** Columns on desktop. Always one column on phones and two on tablets (for 3 and 4). */
  cols: 2 | 3 | 4;
  gap?: "small" | "medium";
  className?: string;
  children: ReactNode;
};

export function Grid({ cols, gap = "medium", className, children }: GridProps) {
  return <div data-stagger className={clsx(s.grid, s[`cols${cols}`], s[gap], className)}>
      {children}
    </div>;
}
