"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import s from "./OpenNow.module.scss";

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

// Computes "open now" in the school's time zone. Renders nothing until mounted (no server/client mismatch).
export function OpenNow({ openLabel, closedLabel }: { openLabel: string; closedLabel: string }) {
  const [state, setState] = useState<"open" | "closed" | null>(null);

  useEffect(() => {
    const compute = () => {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: site.timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
      const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
      const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
      const now = Number(get("hour")) * 60 + Number(get("minute"));
      const slot = site.hours.find((h) => (h.days as readonly number[]).includes(day));
      setState(slot && now >= toMinutes(slot.open) && now < toMinutes(slot.close) ? "open" : "closed");
    };
    compute();
    const id = setInterval(compute, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!state) return null;
  return <span className={clsx(s.tag, state === "closed" && s.closed)}>{state === "open" ? openLabel : closedLabel}</span>;
}
