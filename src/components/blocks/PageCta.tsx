import type { Locale } from "@/i18n/routing";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button/Button";
import { CtaBand } from "@/components/ui/CtaBand/CtaBand";

type PageCtaProps = {
  locale: Locale;
  title: ReactNode;
  text: string;
  /** WhatsApp button label. Defaults to "Write on WhatsApp". */
  whatsappLabel?: string;
  whatsappMessage?: string;
  secondary?: { href: string; label: string };
};

// Closing band: WhatsApp (human fallback) + one secondary action (default: request admission).
export async function PageCta({ locale, title, text, whatsappLabel, whatsappMessage, secondary }: PageCtaProps) {
  const t = await getTranslations({ locale, namespace: "common" });
  return (
    <CtaBand
      title={title}
      text={text}
      actions={
        <>
          <Button href={whatsappUrl(whatsappMessage ?? t("whatsappMessage"))} external variant="whatsapp" icon="whatsapp">
            {whatsappLabel ?? t("writeWhatsapp")}
          </Button>
          <Button href={secondary?.href ?? "/admissions#demande"} variant="light">
            {secondary?.label ?? t("requestAdmission")}
          </Button>
        </>
      }
    />
  );
}
