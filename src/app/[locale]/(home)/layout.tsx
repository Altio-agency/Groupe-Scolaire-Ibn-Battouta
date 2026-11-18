import { resolveLocale } from "@/lib/locale";
import type { ReactNode } from "react";
import { setRequestLocale } from "next-intl/server";
import { SiteChrome } from "@/components/layout/SiteChrome/SiteChrome";

// Home page chrome: the only place where the small decorative Arabic name appears (logo subtitle).
export default async function HomeLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  return (
    <SiteChrome locale={locale} arabic>
      {children}
    </SiteChrome>
  );
}
