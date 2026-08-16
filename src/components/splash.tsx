import { site } from "@/content/site";

/**
 * Load splash: the wordmark types itself onto a white screen, then the whole
 * layer clears to reveal the page.
 *
 * Deliberately pure CSS in a server component — no JavaScript, so a failed or
 * blocked script can never leave a white sheet stuck over the site. It is also
 * `pointer-events: none` throughout, so even in the worst case the page below
 * stays usable.
 *
 * Living in the root layout means it plays on a real page load or reload but
 * not on client-side navigation between routes, which is where a repeat would
 * get irritating.
 */
export function Splash() {
  return (
    <div className="splash" aria-hidden="true">
      <div className="splash-stack">
        {/* data-text sizes the box to the finished word, so the caret can ride
            the exact edge of the reveal instead of overshooting into padding. */}
        <span className="splash-measure display" data-text={site.name}>
          <span
            className="splash-type"
            // One step per character, so the caret advances letter by letter
            // rather than in a fixed 15 regardless of the name's length.
            style={{ "--splash-steps": site.name.length } as React.CSSProperties}
          >
            {site.name}
          </span>
        </span>

        <span className="splash-deva deva">{site.nameDeva}</span>
      </div>
    </div>
  );
}
