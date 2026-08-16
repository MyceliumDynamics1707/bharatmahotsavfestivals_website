import type { Edition } from "./types";
import { getStories, getPublishedStories, withFallback } from "@/storyblok/fetch";
import { mapEdition, type SbEdition } from "@/storyblok/map";
import { editions, placeOf } from "./editions.data";

export { editions, placeOf };

/**
 * Reads editions from Storyblok when a space is connected, and falls back to
 * the list above when it is not — so the site renders either way.
 */
export async function getEditions(): Promise<Edition[]> {
  const stories = await getStories<SbEdition>("editions/");
  return withFallback(stories.map(mapEdition), editions, "editions/");
}

export async function getEdition(slug: string): Promise<Edition | undefined> {
  const all = await getEditions();
  return all.find((edition) => edition.slug === slug);
}

/** generateStaticParams runs outside a request, so it uses the published feed. */
export async function getEditionSlugs(): Promise<string[]> {
  const stories = await getPublishedStories<SbEdition>("editions/");
  return stories.length ? stories.map((s) => s.slug) : editions.map((e) => e.slug);
}
