/**
 * Textes des schémas de la Note Homelab (src/content/notes/homelab-presentation.mdx).
 *
 * Règle de publication : des schémas de principe. Aucune adresse IP, aucun
 * sous-réseau, aucun numéro de VLAN, aucun port, aucun nom DNS interne ni nom
 * de machine.
 */

export type ScenarioId = "vpn" | "local" | "lateral" | "scan";

/** Résultat d'un contrôle du pare-feu : validé, refusé ou sans objet pour ce trajet. */
export type Check = "pass" | "block" | "skip";

export type Scenario = {
  id: ScenarioId;
  /** Libellé de l'onglet. */
  label: string;
  origin: { name: string; detail: string };
  /** Résultat des trois contrôles du pare-feu, dans l'ordre de `firewallChecks`. */
  checks: [Check, Check, Check];
  verdict: "pass" | "block";
  steps: string[];
  /** Étape finale d'un flux bloqué, affichée avec une croix. */
  blockedAt?: string;
};

/** Ce que fait le pare-feu, dans l'ordre, pour chaque paquet. */
export const firewallChecks = [
  { question: "Qui es-tu ?", detail: "clé du tunnel VPN" },
  { question: "D'où vers où ?", detail: "règle entre zones" },
  { question: "Décision", detail: "laisser passer ou couper" },
];

/** Schéma de principe : aucune zone, machine ni règle réelle n'y figure. */
export const scenarios: Scenario[] = [
  {
    id: "vpn",
    label: "Dehors, en VPN",
    origin: { name: "Appareil autorisé", detail: "hors de la maison" },
    checks: ["pass", "pass", "pass"],
    verdict: "pass",
    steps: [
      "Le paquet arrive chiffré, par le tunnel VPN.",
      "Le pare-feu vérifie la clé de l'appareil : il sait qui parle.",
      "Une règle autorise cet appareil à joindre la zone du service.",
      "Le paquet est livré au service.",
    ],
  },
  {
    id: "local",
    label: "Zone locale → service",
    origin: { name: "Appareil local", detail: "dans une zone de la maison" },
    checks: ["skip", "pass", "pass"],
    verdict: "pass",
    steps: [
      "Le paquet part d'une zone locale : pas de tunnel, c'est sa zone d'origine qui l'identifie.",
      "Pour changer de zone, il passe obligatoirement par le pare-feu.",
      "Une règle autorise cette zone à joindre le service : le paquet passe.",
    ],
  },
  {
    id: "lateral",
    label: "Zone isolée → administration",
    origin: { name: "Machine isolée", detail: "zone sans droit d'accès" },
    checks: ["skip", "block", "block"],
    verdict: "block",
    steps: [
      "Une machine tente de joindre l'administration depuis une autre zone.",
      "Le pare-feu cherche une règle entre ces deux zones.",
    ],
    blockedAt: "Aucune règle ne l'autorise : le paquet est coupé.",
  },
  {
    id: "scan",
    label: "Inconnu depuis Internet",
    origin: { name: "Inconnu", detail: "quelque part sur Internet" },
    checks: ["block", "skip", "block"],
    verdict: "block",
    steps: ["Un inconnu envoie un paquet vers la maison."],
    blockedAt: "Il ne présente aucune clé valide : le pare-feu ne répond pas et le paquet est abandonné.",
  },
];

export const wireguardLocks = [
  {
    question: "Qui es-tu ?",
    title: "Une paire de clés par appareil",
    text: "La clé privée ne quitte jamais l'appareil ; OPNsense ne connaît que la clé publique. Un appareil inconnu ne reçoit aucune réponse.",
  },
  {
    question: "D'où parles-tu ?",
    title: "Une adresse par clé",
    text: "Chaque pair n'a droit qu'à son adresse dans le tunnel. Un paquet chiffré avec la bonne clé mais une autre adresse source est écarté.",
  },
  {
    question: "Où as-tu le droit d'aller ?",
    title: "Le pare-feu décide",
    text: "Une fois déchiffré, le paquet passe par les règles de l'interface VPN, comme n'importe quel autre flux.",
  },
];

/** Ce que chaque source a le droit de joindre ; `blocked` est barré. */
export const zoneMatrix = [
  { source: "VPN", detail: "appareils nomades", allowed: ["Administration", "Services"], blocked: [] },
  { source: "Postes", detail: "appareils du foyer", allowed: ["Internet", "Services (poste d'admin en câble)"], blocked: [] },
  { source: "Services", detail: "VM de travail", allowed: ["Internet"], blocked: ["Administration"] },
  { source: "Lab", detail: "tests jetables", allowed: ["Internet"], blocked: ["reste du réseau"] },
  { source: "DMZ", detail: "vide pour l'instant", allowed: ["Internet"], blocked: ["reste du réseau"] },
  { source: "Internet", detail: "tout le monde", allowed: ["tunnel WireGuard"], blocked: ["tout le reste"] },
];
