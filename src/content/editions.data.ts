import type { Edition } from "./types";
import { photoAlbums } from "./photos.data";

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
 * Covers below are the fallbacks. Ten editions now take their cover from the
 * client's Drive archive instead — see `editions` at the foot of this file.
 * The rest keep what they had: New York 2023 and London 2023 use photographs
 * that identify themselves by a dated backdrop, and the remainder are STAND-INS
 * pulled from bharatmahotsavfestivals.com — chosen for carrying no location
 * giveaway, so nothing claims to be somewhere it isn't, but not the edition's
 * own photography.
 */
const listed: Edition[] = [
  {
    slug: "london-2026",
    year: "2026",
    series: "",
    // Named as the client gave it. No festival-document entry exists for this
    // edition yet, so the strand and exact dates are left blank rather than
    // carried over from 2025 on the assumption they repeat.
    title: "Bharat Mahotsav – 11th Edition",
    city: "London",
    country: "United Kingdom",
    dates: "2026",
    // Every venue here is named by the photo archive's own folder names.
    locations: [
      {
        name: "Airwalks",
        venue: "The Washington Mayfair Hotel",
        city: "London",
        dates: "2026",
      },
      {
        name: "Bharat Connect",
        venue: "The Washington Mayfair Hotel",
        city: "London",
        dates: "2026",
      },
      {
        name: "Bharat Gaurav Sanman",
        venue: "House of Lords, Palace of Westminster",
        city: "London",
        dates: "2026",
      },
      {
        name: "Ramagya — cultural programme",
        venue: "The Nehru Centre",
        city: "London",
        dates: "2026",
      },
    ],
    stats: [],
    cover: {
      // Replaced at the foot of this file by the edition's own photography.
      src: "/images/guildhall-reception.webp",
      alt: "Bharat Mahotsav reception",
    },
  },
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
    // The editions document gives only the year; the press document heads this
    // section with the full dates.
    dates: "10th – 12th November 2022",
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
    // The editions document gives only the year; the Drive archive files
    // this event under its exact date.
    dates: "9th February 2020",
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
    // Exact date from the Drive archive's folder name.
    dates: "19th December 2019",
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
    // Exact date from the Drive archive's folder name.
    dates: "11th November 2019",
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
    // Exact dates from the Drive archive's folder name.
    dates: "19th – 20th January 2019",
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
    // Exact dates from the Drive archive's folder name.
    dates: "24th – 26th November 2018",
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

/**
 * The edition's own photography wins over the stand-in wherever the Drive
 * archive holds an album for it. Keeping this as an override rather than
 * editing `cover` in place means the fallback survives: if the archive moves,
 * every edition still has a picture.
 */
export const editions: Edition[] = listed.map((edition) => {
  const album = photoAlbums.find((a) => a.edition === edition.slug);
  if (!album) return edition;

  const [id] = album.photos[album.cover];
  return {
    ...edition,
    cover: { src: `drive:${id}`, alt: `${edition.title} — ${placeOf(edition)}` },
  };
});
