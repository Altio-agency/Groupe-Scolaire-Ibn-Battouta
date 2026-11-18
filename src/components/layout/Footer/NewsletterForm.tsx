"use client";

import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { z } from "zod";
import { submitLead } from "@/lib/leads";
import s from "./Footer.module.scss";

// E-mail only, with the consent sentence next to the button (shown in the note below).
export function NewsletterForm() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const id = useId();
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    if (!z.email().safeParse(email).success) return setState("error");
    const res = await submitLead({ kind: "newsletter", locale, fields: { email } }, `${t("newsSubject")}\n${email}`);
    setState(res.ok ? "done" : "error");
  }

  return (
    <form className={s.news} onSubmit={onSubmit} noValidate>
      <label htmlFor={id} className="sr-only">
        {t("newsPlaceholder")}
      </label>
      <div className={s.newsRow}>
        <input id={id} name="email" type="email" autoComplete="email" placeholder={t("newsPlaceholder")} aria-invalid={state === "error"} aria-describedby={`${id}-msg`} />
      <button type="submit">{t("subscribe")}</button>
      </div>
      <p id={`${id}-msg`} className={s.newsMsg} role="status">
        {state === "error" ? t("newsError") : state === "done" ? t("newsDone") : ""}
      </p>
    </form>
  );
}
