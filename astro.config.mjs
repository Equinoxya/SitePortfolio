// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Hébergé sur Vercel : https://illustration.equipouet.com
export default defineConfig({
  site: "https://illustration.equipouet.com",
  base: "/",
  // Anglais à la racine, français sous /fr/
  i18n: {
    locales: ["en", "fr"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
