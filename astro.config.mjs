// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// URL canonique : alimente les balises canonical/Open Graph et le sitemap.
// À changer en même temps que le domaine personnalisé de Cloudflare Pages.
export default defineConfig({
  site: "https://portfolio.ldesfontaine.com",
  output: "static",
  trailingSlash: "never",
  build: {
    // /notes/homelab-presentation.html est servi sous /notes/homelab-presentation
    // par Cloudflare Pages, sans redirection vers une URL à barre oblique.
    format: "file",
    // La CSP de public/_headers n'autorise que des fichiers servis par le site :
    // aucun style ni script ne doit être injecté en ligne dans le HTML.
    inlineStylesheets: "never",
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
  integrations: [mdx(), sitemap()],
});
