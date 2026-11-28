import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// GitHub Pages project site: https://vasanth-nm.github.io/portfolio/
export default defineConfig({
  site: "https://vasanth-nm.github.io",
  base: "/portfolio",
  output: "static",
  trailingSlash: "ignore",
  integrations: [sitemap()],
  image: {
    // Generated AVIF/WebP variants are served from /portfolio/_astro/
    responsiveStyles: true,
  },
  build: {
    inlineStylesheets: "auto",
  },
});
