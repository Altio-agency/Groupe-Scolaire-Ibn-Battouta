import { site } from "@/config/site";

// Plain wa.me link (free, no API). The message is written in the visitor's language by the caller.
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
