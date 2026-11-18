import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { rich } from "@/lib/rich";
import { getLeadForm } from "@/lib/forms";
import { LeadForm } from "@/components/forms/LeadForm/LeadForm";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow } from "@/components/ui/SectionHead/SectionHead";
import { Steps, type StepItem } from "@/components/ui/Steps/Steps";
import s from "./AdmissionsBlock.module.scss";

// Four steps and a short call-back form (the long form lives on the Admissions page).
export async function AdmissionsBlock({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home.admissions" });
  const form = await getLeadForm(locale, "callback");
  return (
    <Section tone="sand" aria-labelledby="adm-title">
      <div className={s.grid}>
        <div className={s.copy}>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 id="adm-title">{t.rich("title", rich)}</h2>
          <Steps items={t.raw("steps") as StepItem[]} />
        </div>
        <LeadForm id="rappel" kind="admission" {...form} />
      </div>
    </Section>
  );
}
