# Portfolio — Lucas Desfontaine

Site 100 % statique généré par [Astro](https://astro.build) et servi par
Cloudflare Pages. Pas de serveur, pas de base de données, pas de back-office :
le contenu est versionné dans ce dépôt et validé au build.

## Modifier le contenu

| Contenu | Fichier |
| --- | --- |
| Identité, liens, accueil, textes d'interface | `src/data/site.ts` |
| Récit « D'où je viens » (profil) | `src/data/a-propos.md` |
| Notes (une par fichier, Markdown ou MDX) | `src/content/notes/*.{md,mdx}` |
| Textes des schémas de la Note Homelab | `src/data/homelab.ts` |
| Thèmes des Notes | `src/content/themes.yaml` |
| Projets (accueil) | `src/content/projects.yaml` |
| Parcours (profil) | `src/content/timeline.yaml` |
| Certifications | `src/content/certifications.yaml` |
| Images d'une Note | `src/assets/`, référencées en Markdown par chemin relatif |

Les champs attendus sont décrits dans `src/content.config.ts`. Un champ
manquant, une date invalide ou un thème inconnu fait échouer le build : rien
de cassé n'est publié. Les listes YAML s'affichent par `order` croissant.

Pour ajouter une Note : créer `src/content/notes/<slug>.md` avec l'en-tête
d'une Note existante. L'URL sera `/notes/<slug>`.

## Développer

Prérequis : Node.js 22 (voir `.node-version`).

```bash
npm ci
npm run dev      # http://localhost:4321
npm run check    # types et contenu
npm run build    # sortie statique dans dist/
npm run preview  # sert dist/
```

## Déployer sur Cloudflare Pages

Projet Pages relié au dépôt GitHub :

- commande de build : `npm run build`
- répertoire de sortie : `dist`
- version de Node : lue dans `.node-version`

`public/_headers` fixe la CSP et les en-têtes de sécurité, `public/_redirects`
redirige les anciennes URL du site Next.js. L'URL canonique est `site` dans
`astro.config.mjs` (et le sitemap de `public/robots.txt`) : la changer avec le
domaine personnalisé.

## Documentation

- [Charte éditoriale et visuelle](docs/CHARTE-PORTFOLIO.md)
- [Exigences qualité](QUALITE.md)

## Licence

Code personnel sans licence open source. Me contacter avant tout réemploi.
