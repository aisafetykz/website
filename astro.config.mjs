// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://aisafetykz.org",
  // Addresses without a trailing slash (/about, not /about/), each page built
  // as its own file (about.html) so static hosts serve them as they are.
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", ru: "ru" } },
    }),
  ],
});
