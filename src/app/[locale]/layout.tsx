import { resolveLocale } from "@/lib/locale";
import type { Metadata, Viewport } from "next";
import { Amiri, Bricolage_Grotesque, IBM_Plex_Sans_Arabic, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { routing } from "@/i18n/routing";
import "@/styles/globals.scss";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], style: ["normal", "italic"], variable: "--font-jakarta", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Logo wordmark (Bricolage Grotesque) and the Arabic name in the logo hover card (Amiri).
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-bricolage", display: "swap" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-amiri", display: "swap" });
// Decorative Arabic on the home page only: not preloaded elsewhere.
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600"], variable: "--font-plex-arabic", display: "swap", preload: false });

export const viewport: Viewport = { themeColor: "#0e3b2e", width: "device-width", initialScale: 1 };
export const metadata: Metadata = { icons: { icon: "/icon.svg" } };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);

  // Client components only receive the messages they use (footer form, cookie banner).
  const all = await getMessages();
  const clientMessages = { footer: all.footer, cookie: all.cookie };

  return (
    <html lang={locale} className={`${jakarta.variable} ${inter.variable} ${plexArabic.variable} ${bricolage.variable} ${amiri.variable}`}>
      <body>
        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
