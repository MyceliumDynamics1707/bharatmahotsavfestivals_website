import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { STORYBLOK_TAG } from "@/storyblok/fetch";

/**
 * Storyblok publish webhook. Point the space's webhook at:
 *   https://<host>/api/revalidate?secret=<STORYBLOK_WEBHOOK_SECRET>
 *
 * "max" gives stale-while-revalidate: the next visitor is served the cached
 * page immediately while the fresh one is fetched behind them. The single
 * argument form of revalidateTag is deprecated in Next 16.
 */
export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  if (!process.env.STORYBLOK_WEBHOOK_SECRET) {
    return Response.json({ error: "STORYBLOK_WEBHOOK_SECRET is not configured" }, { status: 500 });
  }

  if (searchParams.get("secret") !== process.env.STORYBLOK_WEBHOOK_SECRET) {
    return Response.json({ error: "Invalid secret" }, { status: 401 });
  }

  revalidateTag(STORYBLOK_TAG, "max");

  return Response.json({ revalidated: true, tag: STORYBLOK_TAG, at: Date.now() });
}
