"use client";

import clsx from "clsx";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { localeLabels, localeNames, routing } from "@/i18n/routing";
import s from "./LanguageSwitch.module.scss";

// FR / EN / ES. Real links (work without JavaScript once hydrated pages are cached) and a current marker.
export function LanguageSwitch({ label, inverse }: { label: string; inverse?: boolean }) {
  const current = useLocale();
  const pathname = usePathname();
  return (
    <ul className={clsx(s.list, inverse && s.inverse)} aria-label={label}>
      {routing.locales.map((l) => (
        <li key={l}>
          <Link
            href={pathname}
            locale={l}
            lang={l}
            hrefLang={l}
            title={localeNames[l]}
            aria-current={l === current ? "true" : undefined}
            className={clsx(s.link, l === current && s.isActive)}
          >
            {localeLabels[l]}
          </Link>
        </li>
      ))}
    </ul>
  );
}
