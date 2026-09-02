import type { Media } from "./types";

/**
 * Full-bleed hero slideshow — one image at a time behind the wordmark.
 *
 * The lead frame is the one the client picked out: Karisma Kapoor and Sanjay
 * Kapoor on stage at Bharat Conclave (2nd), London 2019. It runs first because
 * the first slide is both the opening image and the floor the cycle restarts
 * on, so it is the frame a visitor is most likely to actually see.
 *
 * Four more come from the banner slideshow on bharatmahotsavfestivals.com,
 * downloaded and re-encoded here rather than hotlinked, so they survive the
 * site moving onto that domain.
 *
 * Kept to nine: every slide is a full-bleed image sitting in the opening
 * viewport, so each one added is weight the first paint has to carry.
 */
export const heroSlides: Media[] = [
  {
    // Served from the Drive archive, like the rest of that album.
    src: "drive:1FSIFM_ef1hD03kgk-dNP48YSQib6qG9i",
    alt: "Karisma Kapoor and Sanjay Kapoor on stage at Bharat Conclave, London",
  },
  {
    src: "/images/hero-times-square-carpet.webp",
    alt: "The red carpet through Times Square, Bharat Mahotsav New York",
  },
  {
    src: "/images/guildhall-reception.webp",
    alt: "Bharat Mahotsav reception in a historic London hall",
  },
  {
    src: "/images/hero-new-york-stage.webp",
    alt: "Presentation on the Bharat Mahotsav stage in New York",
  },
  {
    src: "/images/classical-dancer.webp",
    alt: "Classical dancer performing at the festival",
  },
  {
    src: "/images/hero-reception-hall.webp",
    alt: "Delegates gathered on stage at a Bharat Mahotsav reception",
  },
  {
    src: "/images/runway-couple.webp",
    alt: "Airwalks runway walk in ethnic couture",
  },
  {
    src: "/images/hero-new-york-performers.webp",
    alt: "Young performers on the Bharat Mahotsav stage in New York",
  },
  {
    src: "/images/times-square-crowd.webp",
    alt: "Crowds gathered for Bharat Mahotsav at Times Square, New York",
  },
];

/** Seconds each image holds before the next one cross-fades in. */
export const HERO_SLIDE_SECONDS = 6;
