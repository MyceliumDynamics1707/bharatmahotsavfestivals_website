import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";

/**
 * Entered by the Storyblok visual editor. The secret stops anyone from putting
 * the site into uncached draft mode by guessing the URL.
 *
 * Set the space's preview URL to:
 *   https://<host>/api/draft?secret=<STORYBLOK_PREVIEW_SECRET>&slug=/
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const slug = searchParams.get("slug") ?? "/";

  if (!process.env.STORYBLOK_PREVIEW_SECRET) {
    return new Response("STORYBLOK_PREVIEW_SECRET is not configured", { status: 500 });
  }

  if (secret !== process.env.STORYBLOK_PREVIEW_SECRET) {
    return new Response("Invalid secret", { status: 401 });
  }

  // Only same-site paths, so the redirect cannot be pointed at another origin.
  const safeSlug = slug.startsWith("/") && !slug.startsWith("//") ? slug : "/";

  const draft = await draftMode();
  draft.enable();

  redirect(safeSlug);
}
