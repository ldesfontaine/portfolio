/**
 * Textes et liens du site qui ne relèvent pas d'une collection.
 * Les Notes, le parcours, les projets et les certifications vivent dans
 * src/content/ ; le récit « À propos » dans src/data/a-propos.md.
 */

export const identity = {
  name: "Lucas Desfontaine",
  role: "DevSecOps · Infrastructure · Sécurité",
  location: "Saint-Étienne",
  email: "lucas.desfontaine1@gmail.com",
  github: "https://github.com/ldesfontaine",
  linkedin: "https://www.linkedin.com/in/lucas-desfontaine-79370a23a/",
};

export const seo = {
  title: "Lucas Desfontaine — DevSecOps & sécurité des infrastructures",
  description:
    "Infrastructure as code, automatisation, observabilité et sécurité : les systèmes que je construis et ce qu'ils m'apprennent.",
  image: "/og-image.png",
  imageAlt: "Portfolio de Lucas Desfontaine",
};

export const home = {
  eyebrow: "DevSecOps · Infrastructure · Sécurité",
  title: "Je construis, sécurise et documente des systèmes.",
  /** Mot du titre mis en couleur ; doit apparaître tel quel dans `title`. */
  titleHighlight: "sécurise",
  description:
    "Conception et exploitation de plateformes fiables : infrastructure as code, automatisation, observabilité et sécurité.",
  portraitCaption: "Construire · sécuriser · comprendre",
  nowTitle: "En ce moment",
  /** Tableau « en ce moment » du hero. */
  now: [
    {
      label: "Poste",
      value: "Tech Ops chez Webqam",
      detail: "Alternance · sécurité, CI/CD, architecture",
    },
    {
      label: "Formation",
      value: "Mastère Ynov",
      detail: "Cloud, sécurité & infrastructure · RNCP 7",
    },
    {
      label: "Projet",
      value: "Kagu",
      detail: "Supervision auto-hébergée · v0.0.1",
      href: "/notes/kagu-presentation",
    },
    {
      label: "Terrain",
      value: "Homelab",
      detail: "OPNsense · Proxmox · WireGuard",
      href: "/notes/homelab-presentation",
    },
  ],
  projectsTitle: "Projets",
  projectsIntro: "Ce que je construis, avec son état réel.",
  notesTitle: "Dernières Notes",
  notesLimit: 3,
};

export const contactBlock = {
  title: "Échanger autour d'un système ou d'un projet.",
  action: "M'écrire",
};

export const notesPage = {
  title: "Notes",
  description: "Notes techniques et retours d'expérience de Lucas Desfontaine.",
  intro:
    "Une idée, une notion ou un choix à la fois. Les thèmes regroupent les Notes qui parlent d'un même sujet.",
  allLabel: "Toutes",
  noThemeLabel: "Sans thème",
};

export const profilePage = {
  title: "Profil",
  description: "Parcours, pratiques et certifications de Lucas Desfontaine.",
  intro:
    "Je conçois et exploite des infrastructures où la sécurité, l'automatisation et la compréhension du système avancent ensemble. Le Homelab sert de terrain réel ; les Notes en montrent les choix et les preuves.",
  sections: {
    stack: "Pratiques",
    about: "D'où je viens",
    timeline: "Parcours",
    certifications: "Certifications",
  },
  /** Pratiques regroupées par domaine. */
  stack: [
    {
      domain: "Infrastructure",
      items: ["Linux", "OPNsense", "Proxmox", "Docker", "Traefik", "WireGuard", "Segmentation réseau"],
    },
    {
      domain: "Automatisation",
      items: ["Ansible", "Bash", "CI/CD", "Infrastructure as Code"],
    },
    {
      domain: "Développement",
      items: ["Go", "Python", "TypeScript"],
    },
    {
      domain: "Sécurité",
      items: ["Durcissement", "Réduction de surface", "Observabilité"],
    },
  ],
};

export const labels = {
  projectStatus: {
    active: "actif",
    experiment: "POC",
    stopped: "interrompu",
  },
  certificationStatus: {
    obtained: "obtenue",
    "in-progress": "en cours",
    "course-only": "cours suivi",
  },
  timelineKind: {
    work: "Expérience",
    education: "Formation",
    lab: "Homelab",
  },
  current: "en cours",
  readingTime: (minutes: number) => `${minutes} min`,
  noteCount: (count: number) => `${count} ${count > 1 ? "Notes" : "Note"}`,
  repository: "Code source",
  readNote: "Lire la Note",
  allNotes: "Toutes les Notes",
  backToNotes: "Toutes les Notes",
  sameTheme: "Même thème",
} as const;
