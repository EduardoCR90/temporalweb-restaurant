import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.temporalweb.codecanario.com/",
  base: "/",
  output: "static",
  trailingSlash: "always",
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
});
