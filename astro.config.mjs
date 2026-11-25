// @ts-check
import { defineConfig } from "astro/config";

import svelte from "@astrojs/svelte";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Used for canonical URLs, hreflang, social preview images and the sitemap.
  site: "https://primadzaky.amania.id",

  integrations: [svelte()],

  image: {
    // Certificate images uploaded to Sanity as plain files can't be resized by Sanity's CDN,
    // so Astro downloads and optimises them at build time.
    domains: ["cdn.sanity.io"],
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
