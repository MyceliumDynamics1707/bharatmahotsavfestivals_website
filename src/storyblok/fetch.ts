import { unstable_cache } from "next/cache";
import { draftMode } from "next/headers";
import { getStoryblokApi, storyblokEnabled } from "./client";

/** Coarse tag the webhook invalidates on any publish. */
export const STORYBLOK_TAG = "storyblok";

export type Story<T = Record<string, unknown>> = {
  id: number;
  uuid: string;
  slug: string;
  full_slug: string;
  name: string;
  content: T;
};

async function requestStories<T>(startsWith: string, version: "draft" | "published") {
  const api = getStoryblokApi();
  const { data } = await api.get("cdn/stories", {
    starts_with: startsWith,
    version,
    per_page: 100,
    // Newest editions first; other folders fall back to manual ordering.
    sort_by: "content.year:desc,position:asc",
  });

  return (data?.stories ?? []) as Story<T>[];
}

/**
 * Published reads are cached and tagged so the publish webhook can invalidate
 * them. Draft reads deliberately skip the cache — the visual editor needs to
 * see each keystroke, not a cached copy.
 */
export async function getStories<T>(startsWith: string): Promise<Story<T>[]> {
  if (!storyblokEnabled) return [];

  /*
   * draftMode() is a dynamic API: reading it opts the whole route out of static
   * prerendering. So it is only consulted when preview is explicitly turned on.
   *
   *   STORYBLOK_PREVIEW unset → every page prerenders, published content only.
   *   STORYBLOK_PREVIEW=1     → pages render per request and the editor sees drafts.
   *
   * Set it on a preview deployment and locally; leave it off in production.
   */
  if (process.env.STORYBLOK_PREVIEW === "1") {
    const { isEnabled: isDraft } = await draftMode();
    if (isDraft) {
      return requestStories<T>(startsWith, "draft");
    }
  }

  const cached = unstable_cache(
    () => requestStories<T>(startsWith, "published"),
    ["storyblok", startsWith],
    { tags: [STORYBLOK_TAG, `storyblok:${startsWith}`], revalidate: 3600 },
  );

  return cached();
}

/**
 * Falls back to placeholder content when a query returns nothing, and says so
 * in dev. Silent fallback is the easy trap when testing: a wrong folder name
 * looks identical to a working site still showing sample data.
 */
export function withFallback<T>(stories: T[], placeholder: T[], folder: string): T[] {
  if (stories.length) return stories;

  if (storyblokEnabled && process.env.NODE_ENV !== "production") {
    console.warn(
      `[storyblok] no stories found under "${folder}" — falling back to placeholder content in src/content. ` +
        `Check the folder name and that at least one story is published (or that STORYBLOK_PREVIEW=1 for drafts).`,
    );
  }

  return placeholder;
}

/**
 * Build-time variant for generateStaticParams, which runs outside a request
 * and so cannot call draftMode().
 */
export async function getPublishedStories<T>(startsWith: string): Promise<Story<T>[]> {
  if (!storyblokEnabled) return [];
  return requestStories<T>(startsWith, "published");
}
