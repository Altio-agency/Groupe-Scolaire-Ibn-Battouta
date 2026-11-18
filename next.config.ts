import path from "node:path";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Static export: the public site runs on any static host (Hostinger Premium included).
// The private portal (later) needs a backend and will live on a VPS.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
  sassOptions: { loadPaths: [path.join(process.cwd(), "src", "styles")] },
};

export default withNextIntl(config);
