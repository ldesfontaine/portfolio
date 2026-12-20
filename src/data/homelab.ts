/**
 * Textes des schémas de la Note Homelab (src/content/notes/homelab-presentation.mdx).
 *
 * Règle de publication : uniquement des noms de zones génériques. Aucune
 * adresse IP, aucun sous-réseau, aucun numéro de VLAN, aucun port, aucun nom
 * DNS interne ni nom de machine.
 */

export type ZoneId = "admin" | "postes" | "services" | "lab" | "dmz";

export const zones: { id: ZoneId; name: string; role: string }[] = [
  { id: "admin", name: "Administration", role: "pare-feu, switch, hyperviseur" },
  { id: "postes", name: "Postes", role: "appareils du foyer" },
  { id: "services", name: "Services", role: "machines virtuelles" },
  { id: "lab", name: "Lab", role: "tests jetables, isolé" },
  { id: "dmz", name: "DMZ", role: "vide pour l'instant" },
];

export type ScenarioId = "vpn" | "poste" | "lateral" | "scan";

export type Scenario = {
  id: ScenarioId;
  /** Libellé de l'onglet. */
  label: string;
  title: string;
  verdict: "pass" | "block";
  steps: string[];
  /** Étape finale d'un flux bloqué, affichée avec une croix. */
  blockedAt?: string;
};

export const scenarios: Scenario[] = [
  {
    id: "vpn",
    label: "Dehors, en VPN",
    title: "Appareil nomade → Services",
    verdict: "pass",
    steps: [
      "L'appareil chiffre le paquet avec sa clé WireGuard et l'envoie à l'adresse publique de la maison.",
      "La box ne redirige qu'un seul port UDP, celui de WireGuard, vers OPNsense.",
      "OPNsense vérifie la clé du pair et son adresse autorisée, puis déchiffre.",
      "La règle de l'interface VPN autorise la zone Services : le paquet y est routé.",
    ],
  },
  {
    id: "poste",
    label: "Poste d'admin → Services",
    title: "Poste d'administration en câble → Services",
    verdict: "pass",
    steps: [
      "Le poste d'administration, branché en câble, émet depuis la zone Postes.",
      "Le switch étiquette le paquet avec sa zone et le remonte à OPNsense par le trunk.",
      "Une règle n'autorise que ce poste, en câble, à joindre Services.",
      "Le paquet redescend vers la VM de travail.",
    ],
  },
  {
    id: "lateral",
    label: "Services → Administration",
    title: "Une zone qui tente d'en joindre une autre",
    verdict: "block",
    steps: [
      "Une machine de la zone Services tente de joindre l'administration.",
      "Le paquet remonte à OPNsense, seul point de passage entre les zones.",
    ],
    blockedAt: "Aucune règle ne l'autorise : la zone Services n'a droit qu'à Internet. Le paquet est rejeté.",
  },
  {
    id: "scan",
    label: "Inconnu depuis Internet",
    title: "Un scan depuis Internet",
    verdict: "block",
    steps: ["Un scan vise l'adresse publique de la maison, sur n'importe quel port."],
    blockedAt:
      "La box ne redirige aucun autre port : le paquet s'arrête là. Sur le port WireGuard, sans clé valide, OPNsense ne répond même pas.",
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
