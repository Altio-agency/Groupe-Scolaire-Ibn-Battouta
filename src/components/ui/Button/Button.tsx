import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Icon, type IconName } from "../Icon/Icon";
import s from "./Button.module.scss";

type Variant = "primary" | "ghost" | "whatsapp" | "light" | "accent";
type Size = "medium" | "small";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  /** Show an arrow after the label. */
  arrow?: boolean;
  block?: boolean;
  children: ReactNode;
  className?: string;
};

type LinkProps = CommonProps & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href" | "className" | "children">;
type ButtonProps = CommonProps & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

// One component for every call to action. Renders a router link, an external link or a button.
export function Button(props: LinkProps | ButtonProps) {
  const { variant = "primary", size = "medium", icon, arrow, block, children, className, ...rest } = props;
  const classes = clsx(s.button, s[variant], s[size], block && s.block, className);
  const content = (
    <>
      {icon ? <Icon name={icon} size={20} /> : null}
      <span>{children}</span>
      {arrow ? <Icon name="arrow" size={18} /> : null}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchor } = rest as Omit<LinkProps, keyof CommonProps>;
    if (external || /^(https?:|tel:|mailto:)/.test(href)) {
      return (
        <a className={classes} href={href} {...anchor} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {content}
        </a>
      );
    }
    return (
      <Link className={classes} href={href} {...anchor}>
        {content}
      </Link>
    );
  }
  const { type = "button", ...btn } = rest as Omit<ButtonProps, keyof CommonProps>;
  return (
    <button className={classes} type={type} {...btn}>
      {content}
    </button>
  );
}
