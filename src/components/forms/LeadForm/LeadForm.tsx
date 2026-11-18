"use client";

import clsx from "clsx";
import { useLocale } from "next-intl";
import { useId, useRef, useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/Button/Button";
import { submitLead, type LeadPayload } from "@/lib/leads";
import { whatsappUrl } from "@/lib/whatsapp";
import s from "./LeadForm.module.scss";

export type FieldDef = {
  name: string;
  type: "text" | "tel" | "email" | "date" | "select" | "textarea" | "checkbox";
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: string[];
  /** Two fields side by side on desktop. */
  half?: boolean;
  /** Small grey hint after the label, e.g. "(optional)". */
  hint?: string;
};

export type LeadFormText = {
  title: string;
  intro?: string;
  submit: string;
  whatsapp?: string;
  consent: string;
  required: string;
  invalidEmail: string;
  invalidPhone: string;
  error: string;
  successTitle: string;
  successWhatsapp: string;
  successEndpoint: string;
  messageHeader: string;
  choose: string;
};

type LeadFormProps = {
  id?: string;
  kind: LeadPayload["kind"];
  fields: FieldDef[];
  text: LeadFormText;
  /** Message sent with the WhatsApp shortcut button. */
  whatsappMessage?: string;
};

function buildSchema(fields: FieldDef[], text: LeadFormText) {
  const shape: Record<string, z.ZodType<string>> = {};
  for (const f of fields) {
    let v: z.ZodType<string>;
    if (f.type === "email") v = f.required ? z.email(text.invalidEmail) : z.union([z.email(text.invalidEmail), z.literal("")]);
    else if (f.type === "tel") v = z.string().trim().regex(/^[+()\d\s.-]{6,20}$/, text.invalidPhone);
    else if (f.required) v = z.string().trim().min(1, text.required);
    else v = z.string().trim();
    shape[f.name] = v;
  }
  return z.object(shape);
}

// One accessible form for admission, trial session and contact. Validation messages are translated; a hidden
// honeypot field catches simple bots. No backend needed (see lib/leads.ts).
export function LeadForm({ id, kind, fields, text, whatsappMessage }: LeadFormProps) {
  const locale = useLocale();
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const [via, setVia] = useState<"endpoint" | "whatsapp" | "mailto">("whatsapp");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (form.get("website")) return; // honeypot
    const raw: Record<string, string> = {};
    for (const f of fields) {
      raw[f.name] = f.type === "checkbox" ? (form.get(f.name) ? "oui" : "") : String(form.get(f.name) ?? "").trim();
    }
    const parsed = buildSchema(fields, text).safeParse(raw);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      const first = fields.find((f) => next[f.name]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    const lines = fields.filter((f) => raw[f.name]).map((f) => `${f.label}: ${raw[f.name]}`);
    const result = await submitLead({ kind, locale, fields: raw }, [text.messageHeader, ...lines].join("\n"));
    if (result.ok) {
      setVia(result.via);
      setStatus("done");
    } else {
      setStatus("failed");
    }
  }

  if (status === "done") {
    return (
      <div className={clsx(s.form, s.done)} id={id} role="status">
        <svg className={s.tick} viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="26" r="24" />
          <path d="M15 27l7.5 7.5L37 19" />
        </svg>
        <h3 className={s.title}>{text.successTitle}</h3>
        <p className={s.intro}>{via === "endpoint" ? text.successEndpoint : text.successWhatsapp}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} className={s.form} id={id} onSubmit={onSubmit} noValidate>
      <header className={s.head}>
        <span className={s.arch} aria-hidden="true">
          <svg viewBox="0 0 40 48" fill="none">
            <path d="M6 46V24C0 16 6 6 16 4c3-1 4-3 4-4 0 1 1 3 4 4 10 2 16 12 10 20v22z" fill="currentColor" />
            <path d="M13 46V26c-3-4 0-9 5-10 1-.3 2-1 2-2 0 1 1 1.7 2 2 5 1 8 6 5 10v20z" fill="#0e3b2e" />
          </svg>
        </span>
        <h3 className={s.title}>{text.title}</h3>
        {text.intro ? <p className={s.intro}>{text.intro}</p> : null}
      </header>
      <div className={s.body}>
      <div className={s.fields}>
        {fields.map((f) => {
          const fid = `${uid}-${f.name}`;
          const err = errors[f.name];
          const common = { id: fid, name: f.name, "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${fid}-err` : undefined } as const;
          if (f.type === "checkbox") {
            return (
              <div key={f.name} className={clsx(s.field, s.full, s.checkRow)}>
                <input type="checkbox" {...common} />
                <label htmlFor={fid}>{f.label}</label>
              </div>
            );
          }
          return (
            <div key={f.name} className={clsx(s.field, f.half ? s.half : s.full)}>
              {f.type === "select" ? (
                <select {...common} defaultValue="" required={f.required}>
                  <option value="" disabled>
                    {text.choose}
                  </option>
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : f.type === "textarea" ? (
                <textarea {...common} rows={4} placeholder={f.placeholder ?? " "} />
              ) : (
                <input
                  {...common}
                  type={f.type}
                  placeholder={f.placeholder ?? " "}
                  autoComplete={f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined}
                  inputMode={f.type === "tel" ? "tel" : undefined}
                />
              )}
              <label htmlFor={fid}>
                {f.label}
                {f.required ? <span aria-hidden="true"> *</span> : null}
                {f.hint ? <small> {f.hint}</small> : null}
              </label>
              {err ? (
                <p id={`${fid}-err`} className={s.error}>
                  {err}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
      {/* honeypot: real visitors never see or fill this field */}
      <div className={s.trap} aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {status === "failed" ? (
        <p className={s.error} role="alert">
          {text.error}
        </p>
      ) : null}
      <Button type="submit" block arrow disabled={status === "sending"}>
        {text.submit}
      </Button>
      {text.whatsapp ? (
        <>
          <p className={s.or} aria-hidden="true" />
          <Button href={whatsappUrl(whatsappMessage)} external variant="whatsapp" icon="whatsapp" block>
            {text.whatsapp}
          </Button>
        </>
      ) : null}
      <p className={s.consent}>{text.consent}</p>
      </div>
    </form>
  );
}
