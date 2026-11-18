import clsx from "clsx";
import type { ReactNode } from "react";
import s from "./DataTable.module.scss";

type DataTableProps = {
  caption: string;
  columns: string[];
  rows: string[][];
  /** Column indexes shown as bold tabular hours. */
  hourColumns?: number[];
  /** Column indexes shown as small pill labels (split on " / "). */
  pillColumns?: number[];
  /** Column indexes shown bold. */
  boldColumns?: number[];
  className?: string;
};

// Responsive table: on a phone each row becomes a stacked card with the column name as a label.
export function DataTable({ caption, columns, rows, hourColumns = [], pillColumns = [], boldColumns = [0], className }: DataTableProps) {
  const cell = (value: string, i: number): ReactNode => {
    if (pillColumns.includes(i)) {
      return value.split(" / ").map((v) => (
        <span key={v} className={s.pill}>
          {v}
        </span>
      ));
    }
    return value;
  };
  return (
    <div className={clsx(s.wrap, className)}>
      <table className={s.table}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((value, i) => (
                <td
                  key={i}
                  data-label={columns[i]}
                  className={clsx(hourColumns.includes(i) && s.hour, boldColumns.includes(i) && s.bold)}
                >
                  {cell(value, i)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
