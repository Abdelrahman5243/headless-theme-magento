import type { NextConfig } from "next";
import { loadEnvConfig } from "@next/env";
import createNextIntlPlugin from "next-intl/plugin";

loadEnvConfig(process.cwd());

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** Product media is served by the Magento host itself. */
const magentoHost = process.env.MAGENTO_GRAPHQL_URL
  ? new URL(process.env.MAGENTO_GRAPHQL_URL).hostname
  : undefined;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: false,
  images: {
    remotePatterns: magentoHost
      ? [{ protocol: "https", hostname: magentoHost, pathname: "/media/**" }]
      : [],
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
