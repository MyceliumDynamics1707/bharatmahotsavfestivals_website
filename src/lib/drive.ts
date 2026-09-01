/**
 * Serving the photo archive straight from the client's Google Drive folder.
 *
 * Nothing is copied into the repo: the browser fetches each frame from Google,
 * which renders it at whatever width is asked for. That keeps the archive a
 * single source of truth while the real hosting is decided — and confines the
 * decision to this file, so moving to a CDN or to /public later means changing
 * `driveUrl` and nothing else.
 *
 * The trade-off is worth stating plainly: these are Google's URLs, not ours.
 * They carry no cache headers we control, they are rate-limited by Google, and
 * they stop resolving the moment a file is moved, renamed, or unshared. They
 * are right for review, not for the live site.
 *
 * Every <img> pointing here sets referrerPolicy="no-referrer". Google inspects
 * the Referer and refuses some of them — a request sent from `localhost`
 * answers 429 while the identical request from a real domain, from 127.0.0.1,
 * or with no Referer at all answers 200. Sending none is accepted everywhere
 * and tells Google nothing it needs.
 */

/** Widths Google will render. Enough spread for a phone and a 2× desktop grid. */
const WIDTHS = [320, 480, 640, 960, 1280, 1600, 2048] as const;

export function driveUrl(id: string, width: number) {
  return `https://lh3.googleusercontent.com/d/${id}=w${width}`;
}

/**
 * The full srcset. `sizes` at the call site decides which width is actually
 * fetched, so a thumbnail never pulls a 2048px render.
 */
export function driveSrcSet(id: string) {
  return WIDTHS.map((w) => `${driveUrl(id, w)} ${w}w`).join(", ");
}

/** Fallback `src` for browsers that ignore srcset. Mid-range, not the largest. */
export function driveFallback(id: string) {
  return driveUrl(id, 960);
}
