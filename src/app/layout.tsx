import type { ReactNode } from "react";

// Pass-through root layout: <html> lives in app/[locale]/layout.tsx so that lang follows the locale.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
