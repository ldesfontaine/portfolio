import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Tout le contenu du site est versionné ici, puis validé au build : une Note
 * qui référence un thème inconnu, une date invalide ou un champ manquant fait
 * échouer `astro build` au lieu de publier une page cassée.
 */

/** `order` croissant = ordre du filtre. */
const themes = defineCollection({
  loader: file("src/content/themes.yaml"),
  schema: z.object({
    order: z.number().int(),
    title: z.string(),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: "*.{md,mdx}", base: "src/content/notes" }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    publishedAt: z.coerce.date(),
    readingTime: z.number().int().positive(),
    tags: z.array(z.string()).default([]),
    themes: z.array(reference("themes")).default([]),
    repository: z.url().optional(),
    /** Avertissement affiché en tête de Note, par exemple un projet interrompu. */
    notice: z.string().optional(),
  }),
});

/** `order` croissant = ordre d'affichage (le chargeur ne garantit pas l'ordre du fichier). */
const timeline = defineCollection({
  loader: file("src/content/timeline.yaml"),
  schema: z.object({
    order: z.number().int(),
    period: z.string(),
    /** Pastille et couleur de la frise : expérience, formation ou homelab. */
    kind: z.enum(["work", "education", "lab"]),
    title: z.string(),
    subtitle: z.string(),
    current: z.boolean().default(false),
  }),
});

/** `order` croissant = ordre d'affichage. */
const certifications = defineCollection({
  loader: file("src/content/certifications.yaml"),
  schema: z.object({
    order: z.number().int(),
    name: z.string(),
    organization: z.string(),
    status: z.enum(["obtained", "in-progress", "course-only"]),
  }),
});

/** `order` croissant = ordre d'affichage (le chargeur ne garantit pas l'ordre du fichier). */
const projects = defineCollection({
  loader: file("src/content/projects.yaml"),
  schema: z.object({
    order: z.number().int(),
    name: z.string(),
    summary: z.string(),
    status: z.enum(["active", "experiment", "stopped"]),
    stack: z.array(z.string()).default([]),
    repository: z.url().optional(),
    note: reference("notes").optional(),
    /** Projet mis en avant en grand format sur l'accueil. */
    featured: z.boolean().default(false),
    /** Schéma illustrant le projet sur sa carte (src/components/ProjectVisual.astro). */
    visual: z.enum(["kagu", "homelab"]).optional(),
  }),
});

export const collections = {
  certifications,
  notes,
  projects,
  themes,
  timeline,
};
