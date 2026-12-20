/**
 * Textes et liens du site qui ne relèvent pas d'une collection.
 * Les Notes, le parcours, les projets et les certifications vivent dans
 * src/content/ ; le récit « À propos » dans src/data/a-propos.md.
 */

export const identity = {
  name: "Lucas Desfontaine",
  role: "DevSecOps · Infrastructure · Sécurité",
  email: "lucas.desfontaine1@gmail.com",
  github: "https://github.com/ldesfontaine",
  linkedin: "https://www.linkedin.com/in/lucas-desfontaine-79370a23a/",
  cv: "/cv/Desfontaine_Lucas_CV.pdf",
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
  description:
    "Conception et exploitation de plateformes fiables : infrastructure as code, automatisation, observabilité et sécurité.",
  portraitCaption: "Lucas Desfontaine",
  /** Fiche « en ce moment » sous le titre. */
  now: [
    {
      label: "Poste",
      value: "Alternant Tech Ops — Webqam",
      detail: "Sécurité, CI/CD, architecture",
    },
    {
      label: "Formation",
      value: "Mastère cloud, sécurité & infrastructure — Ynov",
      detail: "RNCP 7, 2026 — 2028",
    },
    {
      label: "Projet",
      value: "Kagu",
      detail: "Supervision auto-hébergée, v0.0.1",
      href: "https://github.com/ldesfontaine/kagu",
    },
    {
      label: "Terrain",
      value: "Homelab",
      detail: "OPNsense · Proxmox · WireGuard",
      href: "/notes/homelab-presentation",
    },
  ],
  notesTitle: "Notes",
  notesLimit: 3,
  projectsTitle: "Projets",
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
  description: "Parcours, certifications et CV de Lucas Desfontaine.",
  intro:
    "Je conçois et exploite des infrastructures où la sécurité, l'automatisation et la compréhension du système avancent ensemble. Le Homelab sert de terrain réel ; les Notes en montrent les choix et les preuves.",
  specialties: [
    "DevSecOps",
    "Infrastructure as Code",
    "Sécurité des systèmes",
    "Observabilité",
  ],
  sections: {
    about: "D'où je viens",
    timeline: "Parcours",
    certifications: "Certifications",
    cv: "CV",
    contact: "Contact",
  },
  cvLabel: "Ouvrir le CV (PDF)",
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
  current: "en cours",
  readingTime: (minutes: number) => `${minutes} min`,
  noteCount: (count: number) => `${count} ${count > 1 ? "Notes" : "Note"}`,
  repository: "Code source",
  readNote: "Lire la Note",
  backToNotes: "Toutes les Notes",
  sameTheme: "Même thème",
} as const;
