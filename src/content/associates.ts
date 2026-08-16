import type { Associate } from "./types";

/**
 * Supporter logos carried on bharatmahotsavfestivals.com. Names are read from
 * the marks themselves; `kind` is a short read of what each organisation is,
 * and the year each joined is not recorded anywhere available, so it is left
 * off rather than guessed.
 *
 * WEBSITE CONTENT 2.0.docx points to the site's /our-supporters page for the
 * full roster — that page publishes a single combined logo sheet rather than a
 * list, reproduced below the grid until the names are transcribed.
 */
export const associates: Associate[] = [
  {
    name: "Parikh Worldwide Media",
    kind: "Media",
    logo: { src: "/images/assoc-parikh-worldwide-media.webp", alt: "Parikh Worldwide Media" },
  },
  {
    name: "ITV Gold",
    kind: "Broadcast",
    logo: { src: "/images/assoc-itv-gold.webp", alt: "ITV Gold" },
  },
  {
    name: "Kaftgram Production House",
    kind: "Production house",
    logo: { src: "/images/assoc-kaftgram.webp", alt: "Kaftgram Production House" },
  },
  {
    name: "Sanjay Parikh Memorial Trust",
    kind: "Trust",
    logo: { src: "/images/assoc-sanjay-parikh-trust.webp", alt: "Sanjay Parikh Memorial Trust" },
  },
  {
    name: "REDIO",
    kind: "Rescuing Every Distressed Indian Overseas",
    logo: { src: "/images/assoc-redio.webp", alt: "REDIO" },
  },
  {
    name: "Movement of Positivity",
    kind: "Social initiative",
    logo: { src: "/images/assoc-movement-of-positivity.webp", alt: "Movement of Positivity" },
  },
  {
    name: "Techno Inspecta",
    kind: "Inspection services",
    logo: { src: "/images/assoc-techno-inspecta.webp", alt: "Techno Inspecta" },
  },
];

/** The combined sheet published on the festival's own supporters page. */
export const supportersSheet = {
  src: "/images/supporters-sheet.webp",
  alt: "Logos of previous Bharat Mahotsav supporters and partner organisations",
};
