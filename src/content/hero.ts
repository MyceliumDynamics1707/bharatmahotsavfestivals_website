import type { Media } from "./types";

/**
 * Full-bleed hero slideshow — one image at a time behind the wordmark.
 *
 * Only the 1968px-wide originals are used here; the smaller 984px files go
 * soft when stretched across a desktop viewport. Ordered so the strands
 * alternate: scale, prestige, culture, runway, honours, place.
 */
export const heroSlides: Media[] = [
  {
    src: "/images/times-square-crowd.webp",
    alt: "Crowds gathered for Bharat Mahotsav at Times Square, New York",
  },
  {
    src: "/images/guildhall-reception.webp",
    alt: "Bharat Mahotsav reception in a historic London hall",
  },
  {
    src: "/images/classical-dancer.webp",
    alt: "Classical dancer performing at the festival",
  },
  {
    src: "/images/runway-couple.webp",
    alt: "Airwalks runway walk in ethnic couture",
  },
  {
    src: "/images/samman-recipients-stage.webp",
    alt: "Bharat Gaurav Samman recipients on stage",
  },
  {
    src: "/images/london-eye-delegation.webp",
    alt: "Festival delegation on the South Bank, London",
  },
];

/** Seconds each image holds before the next one cross-fades in. */
export const HERO_SLIDE_SECONDS = 6;
