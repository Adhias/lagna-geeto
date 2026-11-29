import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://adhias.github.io",
  base: "/lagna-geeto",
  integrations: [
    starlight({
      title: "લગ્ન ગીતો",
      defaultLocale: "root",
      locales: { root: { label: "ગુજરાતી", lang: "gu" } },
      favicon: "/favicon.svg",
      tableOfContents: false,
      components: { Footer: "./src/components/Footer.astro" },
      sidebar: [{ label: "ગીતો", items: [{ autogenerate: { directory: "songs" } }] }],
    }),
  ],
});
