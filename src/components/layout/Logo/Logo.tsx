import clsx from "clsx";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import s from "./Logo.module.scss";

type LogoProps = {
  /** Small decorative Arabic name under the wordmark. Home page only. */
  arabic?: boolean;
  inverse?: boolean;
  label: string;
};

// Monogram in a horseshoe arch + wordmark. Drawn by us, no downloaded asset.
export function Logo({ arabic, inverse, label }: LogoProps) {
  return (
    <Link href="/" className={clsx(s.logo, inverse && s.inverse)} aria-label={label}>
      <span className={s.mark} aria-hidden="true">
        {site.monogram}
      </span>
      <span className={s.text}>
        <b>
          Groupe Scolaire
          <br />
          Ibn Battouta
        </b>
        {arabic ? (
          <span className="ar" lang="ar">
            {site.arabicName}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
