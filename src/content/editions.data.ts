import type { Edition } from "./types";

/**
 * The seventeen editions listed in BHARAT MAHOTSAV EDITIONS.docx, newest first.
 *
 * `title` reproduces each event's name exactly as the document writes it —
 * including the ordinals and qualifiers ("(2nd)", "15th", "®") — rather than a
 * tidied-up version. `series` carries the parenthetical strand where the
 * document gives one, and place and dates are split out of the same line.
 *
 * Venue breakdowns, attendance figures and per-edition write-ups are not in the
 * document, so `locations`, `stats` and `blurb` are intentionally empty — the
 * components hide those blocks rather than showing invented numbers.
 *
 * Covers: New York 2023 and London 2023 use photographs that identify
 * themselves by a dated backdrop. Every other cover is a STAND-IN pulled from
 * bharatmahotsavfestivals.com — chosen for carrying no location giveaway, so
 * nothing claims to be somewhere it isn't, but not the edition's own
 * photography. The document notes the real archive is "available on the hard
 * drive in separate folders"; swap `src` per edition as those arrive.
 */
export const editions: Edition[] = [
  {
    slug: "london-2025",
    year: "2025",
    series: "Swadeshi Connect",
    title: "Bharat Mahotsav – Festival of One India",
    city: "London",
    country: "United Kingdom",
    dates: "14th – 18th February 2025",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/guildhall-reception.webp",
      alt: "Bharat Mahotsav reception",
    },
  },
  {
    slug: "indore-2024",
    year: "2024",
    series: "",
    title: "World Art Day – Heritage Art Exhibition",
    // The state belongs to the place, not the country — keeping it out of
    // `country` is what lets the Countries counter stay accurate.
    city: "Indore, Madhya Pradesh",
    country: "India",
    dates: "14 & 15 April 2024",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/bmf-drawing-room.webp",
      alt: "Festival gathering",
    },
  },
  {
    slug: "london-2024",
    year: "2024",
    series: "Swadeshi Connect",
    title: "Bharat Mahotsav – Festival of One India",
    city: "London",
    country: "United Kingdom",
    dates: "16th – 18th February 2024",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/honours-presentation.webp",
      alt: "Presentation at a Bharat Mahotsav reception",
    },
  },
  {
    slug: "new-york-2023",
    year: "2023",
    series: "",
    title: "Bharat Mahotsav – Festival of One India",
    city: "New York",
    country: "USA",
    dates: "24th – 28th August 2023",
    locations: [],
    stats: [],
    cover: {
      src: "/images/new-york-honours.webp",
      alt: "Bharat Mahotsav New York 2023 honours presentation",
    },
  },
  {
    slug: "london-2023",
    year: "2023",
    series: "Swadeshi Connect",
    title: "Bharat Mahotsav – Festival of One India",
    city: "London",
    country: "United Kingdom",
    dates: "10 May – 15 May 2023",
    locations: [],
    stats: [],
    cover: {
      src: "/images/london-2023-honours.webp",
      alt: "Bharat Mahotsav London 2023 honours presentation",
    },
  },
  {
    slug: "hollywood-2022",
    year: "2022",
    series: "Celebrating Azadi ka Amrit Mahotsav",
    title: "Bharat Mahotsav",
    city: "Hollywood",
    country: "USA",
    dates: "2022",
    blurb: "Celebrating Azadi ka Amrit Mahotsav & 75th years of Indian Independence.",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/stage-hosts.webp",
      alt: "Hosts on stage",
    },
  },
  {
    slug: "oslo-2022",
    year: "2022",
    series: "",
    title: "Bharat Mahotsav – Festival of One India",
    city: "Oslo",
    country: "Norway",
    dates: "8th – 12th September 2022",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/performers-ensemble.webp",
      alt: "Ensemble on stage",
    },
  },
  {
    slug: "london-2022",
    year: "2022",
    series: "",
    title: "Bharat Mahotsav – Festival of One India",
    city: "London",
    country: "United Kingdom",
    dates: "20th – 25th April 2022",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/delegates-marquee.webp",
      alt: "Delegates at the festival",
    },
  },
  {
    slug: "zurich-2021",
    year: "2021",
    series: "",
    title: "Bharat Mahotsav (Festival of One India)",
    city: "Zurich",
    country: "Switzerland",
    dates: "20th – 24th November 2021",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/delegates-room.webp",
      alt: "Delegates assembled",
    },
  },
  {
    slug: "dubai-2021",
    year: "2021",
    series: "",
    title: "Bharat Mahotsav – Festival of New India",
    city: "Dubai",
    country: "UAE",
    dates: "2021",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/dignitaries-portrait.webp",
      alt: "Dignitaries at the festival",
    },
  },
  {
    slug: "hollywood-2020",
    year: "2020",
    series: "",
    title: "Hollywood Tribute® Awards & Oscars",
    // The document gives only "USA" for this entry — no city.
    city: "",
    country: "USA",
    dates: "2020",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/award-group-red.webp",
      alt: "Recipients with their citations",
    },
  },
  {
    slug: "delhi-2019",
    year: "2019",
    series: "",
    title: "Santagiri To Khadigiri",
    city: "Delhi",
    country: "India",
    dates: "2019",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/classical-dancer.webp",
      alt: "Classical dancer performing",
    },
  },
  {
    slug: "london-2019",
    year: "2019",
    series: "",
    title: "Bharat Conclave (2nd) & Aavaran (2nd)",
    city: "London",
    country: "United Kingdom",
    dates: "2019",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/bmf-award-presentation.webp",
      alt: "Award presentation",
    },
  },
  {
    slug: "dubai-2019",
    year: "2019",
    series: "",
    title: "Bharat Mahotsav",
    city: "Dubai",
    country: "UAE",
    dates: "2019",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/royal-audience.webp",
      alt: "Presentation to visiting dignitaries",
    },
  },
  {
    slug: "varanasi-2019",
    year: "2019",
    series: "",
    title: "15th Pravasi Bharatiya Divas",
    city: "Varanasi",
    country: "India",
    dates: "2019",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/confluence-ensemble.webp",
      alt: "Performers at a Confluence presentation",
    },
  },
  {
    slug: "london-2018",
    year: "2018",
    series: "",
    title: "Bharat Conclave (1st)",
    city: "London",
    country: "United Kingdom",
    dates: "2018",
    locations: [],
    stats: [],
    cover: {
      // Stand-in until this edition's own photography is supplied.
      src: "/images/marquee-handshake.webp",
      alt: "Delegates meeting at the festival",
    },
  },
];

/** Place label that stays correct when the document gives no city. */
export function placeOf(edition: Edition) {
  return edition.city ? `${edition.city}, ${edition.country}` : edition.country;
}
