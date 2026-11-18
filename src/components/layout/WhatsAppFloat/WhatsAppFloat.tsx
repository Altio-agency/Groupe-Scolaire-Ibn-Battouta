import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { whatsappUrl } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon/Icon";
import s from "./WhatsAppFloat.module.scss";

// Quick contact on every page. The prefilled message is written in the visitor's language.
export async function WhatsAppFloat({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "common" });
  return (
    <a className={s.float} href={whatsappUrl(t("whatsappMessage"))} target="_blank" rel="noopener noreferrer" aria-label={t("whatsappLabel")}>
      <Icon name="whatsapp" size={30} />
    </a>
  );
}
