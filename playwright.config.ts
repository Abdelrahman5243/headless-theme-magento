import { loadEnvConfig } from "@next/env";
import { defineConfig } from "@playwright/test";

loadEnvConfig(process.cwd());

const PORT = 3200;

/**
 * E2E against the real Magento backend (MAGENTO_GRAPHQL_URL).
 * Run `npm run build` first; tests start the production server.
 */
export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  fullyParallel: false,
  use: {
    baseURL: `http://localhost:${PORT}`,
    // System Google Chrome: no browser download needed.
    channel: "chrome",
    trace: "retain-on-failure",
  },
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/en`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
