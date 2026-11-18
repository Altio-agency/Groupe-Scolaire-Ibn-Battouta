"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button/Button";
import { Icon } from "@/components/ui/Icon/Icon";
import s from "./Header.module.scss";

export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

type HeaderProps = {
  logo: React.ReactNode;
  items: NavItem[];
  cta: { href: string; label: string };
  labels: { menu: string; close: string; main: string };
  switcher: React.ReactNode;
};

function isActive(pathname: string, item: NavItem): boolean {
  const hrefs = [item.href, ...(item.children?.map((c) => c.href) ?? [])];
  return hrefs.some((h) => (h === "/" ? pathname === "/" : pathname === h || pathname.startsWith(`${h}/`)));
}

// Desktop: link row with hover/focus dropdowns. Below 1100 px: a full-screen menu with the same links.
export function Header({ logo, items, cta, labels, switcher }: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close on navigation and on Escape; lock page scroll while the menu is open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={s.header}>
      <div className={s.bar}>
        {logo}
        <nav className={s.nav} aria-label={labels.main}>
          <ul className={s.links}>
            {items.map((item) => (
              <li key={item.href} className={clsx(s.item, item.children && s.hasMenu)}>
                <Link href={item.href} className={clsx(s.link, isActive(pathname, item) && s.isActive)} aria-current={isActive(pathname, item) && !item.children ? "page" : undefined}>
                  {item.label}
                  {item.children ? <Icon name="chevron" size={14} className={s.chevron} /> : null}
                </Link>
                {item.children ? (
                  <ul className={s.menu}>
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className={s.menuLink} aria-current={pathname === c.href ? "page" : undefined}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
        <div className={s.actions}>
          <Button href={cta.href} size="small" className={s.cta}>
            {cta.label}
          </Button>
          <button type="button" className={s.burger} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            <Icon name={open ? "close" : "menu"} size={26} />
            <span className="sr-only">{open ? labels.close : labels.menu}</span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={clsx(s.drawer, open && s.isOpen)} hidden={!open}>
        <nav aria-label={labels.main}>
          <ul className={s.drawerList}>
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={clsx(s.drawerLink, isActive(pathname, item) && s.isActive)}>
                  {item.label}
                </Link>
                {item.children ? (
                  <ul className={s.drawerSub}>
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className={s.drawerSubLink}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
        <div className={s.drawerFoot}>
          <Button href={cta.href} block>
            {cta.label}
          </Button>
          <div className={s.drawerSwitch}>{switcher}</div>
        </div>
      </div>
    </header>
  );
}
