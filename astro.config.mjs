import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL || "https://www.temporalweb.codecanario.com/",
  base: process.env.SITE_BASE || "/",
  output: "static",
  trailingSlash: "always",
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
});
