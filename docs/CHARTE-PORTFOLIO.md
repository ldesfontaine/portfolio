# Charte du portfolio

Source canonique de la direction visuelle, de la structure éditoriale et des
limites du portfolio.

## Positionnement

Le site présente ce que Lucas construit, sécurise et documente. Il reste utile
à un recruteur ou à un manager technique sans se comporter comme une
candidature permanente. Les textes sont courts et factuels : pas de formule
marketing, pas de capacité annoncée qui n'est pas prouvée.

Navigation : **Notes** (contenus, filtrables par thème) et **Profil**
(parcours, certifications, CV, contact). Le CV PDF est accessible depuis l'en-tête.

## Direction visuelle

Registre : revue technique imprimée.

| Rôle | Valeur | Contraste sur papier |
| --- | --- | --- |
| Papier (fond) | `#f3f0e8` | — |
| Surface | `#e9e5da` | — |
| Encre | `#141310` | 16,3:1 |
| Encre atténuée | `#5c574c` | 6,3:1 |
| Accent signal | `#b8380f` | 5,1:1 |

- un seul accent, réservé aux actions, à l'état actif et aux repères numérotés ;
- filets de 1 px, aucune ombre, aucun flou, aucun dégradé ;
- *Instrument Serif* pour les titres, *Instrument Sans* pour la lecture,
  *JetBrains Mono* pour les dates, numéros et métadonnées ;
- listes en lignes tabulaires numérotées plutôt qu'en grilles de cartes ;
- portrait illustré affiché en niveaux de gris, légendé comme une figure ;
- transitions de 180 ms au plus, désactivées par `prefers-reduced-motion`.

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
