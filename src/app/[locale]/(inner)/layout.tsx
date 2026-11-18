import { resolveLocale } from "@/lib/locale";
import type { ReactNode } from "react";
import { setRequestLocale } from "next-intl/server";
import { SiteChrome } from "@/components/layout/SiteChrome/SiteChrome";

// Every page except the home page: no Arabic text anywhere (the site languages are FR, EN, ES).
export default async function InnerLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  return <SiteChrome locale={locale}>{children}</SiteChrome>;
}
