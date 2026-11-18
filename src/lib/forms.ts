import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { raw } from "@/lib/raw";
import type { FieldDef, LeadFormText } from "@/components/forms/LeadForm/LeadForm";

type Def = { name: string; type: FieldDef["type"]; required?: boolean; half?: boolean; options?: "levels" | "languages" | "types" | "ages" | "subjects" };

// Which fields each form has. Labels, placeholders, options and messages come from messages/<locale>.json.
const DEFS = {
  callback: [
    { name: "parent", type: "text", required: true },
    { name: "phone", type: "tel", required: true, half: true },
    { name: "level", type: "select", required: true, half: true, options: "levels" },
    { name: "language", type: "select", options: "languages" },
  ],
  admission: [
    { name: "child", type: "text", required: true, half: true },
    { name: "birth", type: "date", required: true, half: true },
    { name: "level", type: "select", required: true, half: true, options: "levels" },
    { name: "kind", type: "select", half: true, options: "types" },
    { name: "parent", type: "text", required: true },
    { name: "phone", type: "tel", required: true, half: true },
    { name: "email", type: "email", half: true },
    { name: "special", type: "checkbox" },
    { name: "message", type: "textarea" },
  ],
  trial: [
    { name: "child", type: "text", required: true, half: true },
    { name: "age", type: "select", required: true, half: true, options: "ages" },
    { name: "school", type: "text" },
    { name: "phone", type: "tel", required: true },
    { name: "special", type: "checkbox" },
  ],
  contact: [
    { name: "name", type: "text", required: true },
    { name: "phone", type: "tel", required: true, half: true },
    { name: "email", type: "email", half: true },
    { name: "subject", type: "select", options: "subjects" },
    { name: "message", type: "textarea", required: true },
  ],
} satisfies Record<string, Def[]>;

export type FormKey = keyof typeof DEFS;

type FieldCopy = { label: string; placeholder?: string; hint?: string };

export async function getLeadForm(locale: Locale, key: FormKey) {
  const t = await getTranslations({ locale, namespace: "forms" });
  const copy = raw<Record<string, FieldCopy>>(t, "fields");
  const options = raw<Record<string, string[]>>(t, "options");
  const fields: FieldDef[] = (DEFS[key] as Def[]).map((d) => ({
    name: d.name,
    type: d.type,
    required: d.required,
    half: d.half,
    label: copy[d.name].label,
    placeholder: copy[d.name].placeholder,
    hint: copy[d.name].hint,
    options: d.options ? options[d.options] : undefined,
  }));
  const text: LeadFormText = {
    title: t(`${key}.title`),
    intro: t(`${key}.intro`),
    submit: t(`${key}.submit`),
    whatsapp: t(`${key}.whatsapp`),
    messageHeader: t(`${key}.messageHeader`),
    consent: t("common.consent"),
    required: t("common.required"),
    invalidEmail: t("common.invalidEmail"),
    invalidPhone: t("common.invalidPhone"),
    error: t("common.error"),
    successTitle: t("common.successTitle"),
    successWhatsapp: t("common.successWhatsapp"),
    successEndpoint: t("common.successEndpoint"),
    choose: t("common.choose"),
  };
  return { fields, text, whatsappMessage: t(`${key}.whatsappMessage`) };
}
