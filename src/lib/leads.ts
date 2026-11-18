import { site } from "@/config/site";
import { whatsappUrl } from "./whatsapp";

export type LeadPayload = {
  kind: "admission" | "trial" | "contact" | "newsletter";
  locale: string;
  fields: Record<string, string>;
};

export type LeadResult = { ok: true; via: "endpoint" | "whatsapp" | "mailto" } | { ok: false };

const ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;

// Forms need no backend. If NEXT_PUBLIC_LEAD_ENDPOINT is set (a small PHP endpoint on the host, later the
// portal API) the JSON is posted there. Otherwise the visitor gets a ready-made WhatsApp message (contact,
// admission, trial) or an e-mail (newsletter). Nothing is stored in the browser, and no card data is ever asked.
export async function submitLead(payload: LeadPayload, message: string): Promise<LeadResult> {
  if (ENDPOINT) {
    try {
      const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      return res.ok ? { ok: true, via: "endpoint" } : { ok: false };
    } catch {
      return { ok: false };
    }
  }
  if (payload.kind === "newsletter") {
    window.location.href = `mailto:${site.emails.general}?subject=${encodeURIComponent(message.split("\n")[0])}&body=${encodeURIComponent(message)}`;
    return { ok: true, via: "mailto" };
  }
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  return { ok: true, via: "whatsapp" };
}
