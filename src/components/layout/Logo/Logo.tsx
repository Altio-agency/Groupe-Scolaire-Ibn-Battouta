import clsx from "clsx";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import s from "./Logo.module.scss";

type LogoProps = {
  label: string;
  inverse?: boolean;
  /** Footer: show the full names under the wordmark instead of a hover card. */
  expanded?: boolean;
};

// Wordmark only (no icon): "Ibn Battuta" in Bricolage Grotesque with a saffron full stop.
// Hovering or focusing it slides down a card with the full name in English and Arabic.
export function Logo({ label, inverse, expanded }: LogoProps) {
  return (
    <Link href="/" className={clsx(s.logo, inverse && s.inverse, expanded && s.expanded)} aria-label={label}>
      <span className={s.wordmark}>
        {site.wordmark}
        <span className={s.dot}>.</span>
      </span>
      <span className={s.names}>
        <b>{site.name}</b>
        <span className="ar" lang="ar">
          {site.arabicName}
        </span>
      </span>
    </Link>
  );
}
