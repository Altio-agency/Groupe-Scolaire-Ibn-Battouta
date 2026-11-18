import type fr from "@/messages/fr.json";

// Typed keys: t("home.hero.title") is checked against the French messages (the source language).
declare module "next-intl" {
  interface AppConfig {
    Messages: typeof fr;
  }
}

declare module "*.module.scss" {
  const classes: { readonly [key: string]: string };
  export default classes;
}
declare module "*.scss";
