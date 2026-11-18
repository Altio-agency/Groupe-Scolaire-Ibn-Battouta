"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import s from "./CookieBanner.module.scss";

const KEY = "ibn-cookie-choice";

// This site sets no tracking cookie. The banner records the choice so that a measurement tool added later
// stays off until the visitor accepts. Storage may be blocked: every access is wrapped.
export function CookieBanner() {
  const t = useTranslations("cookie");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(!localStorage.getItem(KEY));
    } catch {
      setVisible(true);
    }
  }, []);

  function choose(value: "accepted" | "refused") {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* private window or blocked storage: the choice just lasts for this page */
    }
    setVisible(false);
  }

  if (!visible) return null;
  return (
    <section className={s.banner} aria-label={t("title")}>
      <p className={s.text}>
        <strong>{t("title")}</strong> {t("text")}
      </p>
      <div className={s.actions}>
        <Button href="/confidentialite#cookies" variant="ghost" size="small" className={s.ghost}>
          {t("customize")}
        </Button>
        <Button variant="ghost" size="small" className={s.ghost} onClick={() => choose("refused")}>
          {t("refuse")}
        </Button>
        <Button variant="accent" size="small" onClick={() => choose("accepted")}>
          {t("accept")}
        </Button>
      </div>
    </section>
  );
}
