import { redirect } from "next/navigation";
import { routing } from "@/i18n/routing";

// "/" has no content: it sends visitors to the default language (French).
export default function RootPage() {
  redirect(`/${routing.defaultLocale}/`);
}
