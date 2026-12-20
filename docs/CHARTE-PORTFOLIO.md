# Charte du portfolio

Source canonique de la direction visuelle, de la structure éditoriale et des
limites du portfolio.

## Positionnement

Le site présente ce que Lucas construit, sécurise et documente. Il reste utile
à un recruteur ou à un manager technique sans se comporter comme une
candidature permanente. Les textes sont courts et factuels : pas de formule
marketing, pas de capacité annoncée qui n'est pas prouvée.

Navigation : **Notes** (contenus, filtrables par thème) et **Profil**
(pratiques, parcours, certifications). Le contact est un bandeau commun en pied de page. Le CV PDF est retiré en attendant une version à jour.

## Direction visuelle

Palette d'origine de Lucas, sur fond sombre, composée par aplats francs.

| Rôle | Valeur | Contraste sur l'encre |
| --- | --- | --- |
| Encre prune (fond) | `#18131f` | — |
| Encre relevée (cartes) | `#201927` | — |
| Mauve profond (aplats) | `#69407b` | texte clair : 7,2:1 |
| Mauve lisible | `#b999c7` | 7,3:1 |
| Orange signal | `#d96542` | 5,1:1 |
| Texte | `#f5f1f4` | 16,3:1 |
| Texte atténué | `#aaa1ae` | 7,3:1 |

- l'orange signale une action, un état actif ou le mot clé du titre ; le mauve
  structure (bandes diagonales qui prolongent l'aplat du portrait, carte mise
  en avant, bandeau contact) ;
- pas de halo, de flou ni de dégradé décoratif ;
- *Bricolage Grotesque* pour les titres, *DM Sans* pour la lecture,
  *JetBrains Mono* pour les métadonnées et le wordmark `lucas.desf` ;
- portrait illustré en couleur, cadre décalé orange et cartouche nominatif ;
- projets en cartes différenciées : grandes cartes avec schéma pour les projets
  mis en avant, cartes compactes sinon, pointillés pour un projet interrompu ;
- parcours en frise verticale, pastille colorée selon le type (expérience,
  formation, homelab) ;
- mouvement : transitions de page natives (View Transitions, sans JavaScript),
  apparition au défilement pilotée par CSS, survols de 200 ms ; tout est coupé
  par `prefers-reduced-motion`.

Les polices sont auto-hébergées : le site ne contacte aucun domaine tiers.

## Modèle éditorial

Une **Note** est le seul objet à lire. Un **Thème** est une étiquette qui
regroupe des Notes ; il ne crée pas de page et ne change jamais l'URL d'une
Note (`/notes/<slug>`). Le filtre de `/notes` accepte `?theme=<id>` ; sans
JavaScript, toutes les Notes restent visibles.

Une Note décrivant un projet arrêté porte un champ `notice` qui l'indique en
tête de page.

## Homelab

Les pages publiques distinguent ce qui est documenté, implémenté et prouvé.
Elles ne publient ni adresse, ni IP, ni clé, ni inventaire privé, ni topologie
exploitable. La relecture humaine reste obligatoire avant publication.

## Sécurité

- site statique : aucune surface serveur, aucun compte, aucune donnée stockée ;
- CSP stricte (`default-src 'none'`, ressources servies par le site
  uniquement), aucun script ni style en ligne ;
- le contenu Markdown est versionné et relu ; aucune saisie visiteur.

Risque résiduel : une description publique peut toujours révéler des choix
techniques ; les dépendances de build (Astro, Sharp, SVGO) restent une chaîne
d'approvisionnement à maintenir à jour.
