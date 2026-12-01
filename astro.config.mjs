// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://aisafetykz.org",
  integrations: [
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", ru: "ru" } },
    }),
  ],
});
