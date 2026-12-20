import { getCollection, type CollectionEntry } from "astro:content";

export type Note = CollectionEntry<"notes">;

/** Notes publiées, de la plus récente à la plus ancienne. */
export async function getNotes(): Promise<Note[]> {
  const notes = await getCollection("notes");
  return notes.sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf(),
  );
}

/** Titre de chaque thème, indexé par son identifiant. */
export async function getThemeTitles(): Promise<Map<string, string>> {
  const themes = await getCollection("themes");
  return new Map(themes.map((theme) => [theme.id, theme.data.title]));
}

/** Les dates du contenu sont des jours calendaires : les lire en UTC évite un décalage d'un jour. */
export function formatDate(date: Date, month: "short" | "long" = "short"): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month,
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
