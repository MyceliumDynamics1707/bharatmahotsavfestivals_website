import type { Programme } from "./types";
import { airwalksIntro } from "./airwalks";

/**
 * The platforms that run inside Bharat Mahotsav, per the client document.
 *
 * Note: "B.C" in the original brief is Bharat *Connect* — the business and
 * investment summit — not Confluence. Confluence is the separate social
 * initiative covered under CSR.
 */
export const programmes: Programme[] = [
  {
    slug: "bharat-connect",
    abbr: "BC",
    name: "Bharat Connect",
    tagline: "Business & Investment Summit",
    blurb:
      "The summit convenes business leaders, entrepreneurs, investors, policymakers and innovators around emerging industries, strategic partnerships and new avenues for investment — connecting Indian enterprises with global investors, partners and markets.",
    href: "/about#bharat-connect",
    external: { label: "Visit bharatconnect.live", href: "https://www.bharatconnect.live/" },
    image: { src: "/images/marquee-handshake.webp", alt: "Delegates meeting at the Bharat Connect summit" },
  },
  {
    slug: "bharat-gaurav-samman",
    abbr: "BGS",
    name: "Bharat Gaurav Sanman",
    tagline: "The honours",
    blurb:
      "Recognising individuals of substance whose excellence has made a positive impact on society. Recipients are presented before a gathering of global elites, in a felicitation befitting their achievements.",
    href: "/awards",
    image: { src: "/images/samman-presentation.webp", alt: "Bharat Gaurav Sanman presented on stage" },
    honours: true,
  },
  {
    slug: "airwalks",
    abbr: "AW",
    name: "Airwalks",
    tagline: "The fashion show",
    blurb:
      "A runway platform built to spotlight designers, students and entrepreneurs at every stage of their journey — a stage to showcase craft, build a brand and reach a global audience.",
    href: "/airwalks",
    external: { label: "Visit airwalks.in", href: airwalksIntro.href },
    image: { src: "/images/runway-couple.webp", alt: "Airwalks runway walk" },
  },
  {
    slug: "educon",
    abbr: "EC",
    name: "EduCon",
    // Inferred from the name — the client document lists this platform but
    // supplies no description for it yet.
    tagline: "The education platform",
    blurb: "One of the Mahotsav's distinctive platforms. Full programme description still to be supplied.",
    href: "/about#educon",
    image: { src: "/images/new-york-panel.webp", alt: "Panel session on stage in New York" },
  },
];
