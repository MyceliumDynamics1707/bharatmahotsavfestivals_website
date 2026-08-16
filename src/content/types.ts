/**
 * Shapes for every content collection on the site.
 *
 * Content under src/content now comes from the client documents in /content.
 * Anything still awaiting material is marked in the file that holds it.
 */

export type Media = {
  /** Leave undefined to render the labelled placeholder frame. */
  src?: string;
  alt: string;
  /** Shown inside the placeholder so empty slots are self-describing. */
  caption?: string;
};

export type Location = {
  name: string;
  venue: string;
  city: string;
  dates: string;
};

export type Edition = {
  slug: string;
  year: string;
  /** The strand this edition ran under, e.g. "Festival of One India". */
  series: string;
  title: string;
  city: string;
  country: string;
  dates: string;
  /** Not supplied per edition yet — the ledger hides the row when empty. */
  blurb?: string;
  locations: Location[];
  stats: { label: string; value: string }[];
  cover: Media;
};

export type Programme = {
  slug: string;
  abbr: string;
  name: string;
  tagline: string;
  blurb: string;
  href: string;
  image: Media;
  /** Marks the honours thread so the marigold accent stays scoped to it. */
  honours?: boolean;
};

export type Recipient = {
  name: string;
  /** Their standing. Absent where none has been supplied yet. */
  title?: string;
};

export type Participant = {
  name: string;
  /** Absent where no portrait has been supplied — the frame falls back. */
  photo?: Media;
  /** The fashion label they show under, where they have one. */
  label?: string;
  role: string;
  /** Airwalks opens its runway to both established labels and students. */
  track: "designer" | "student";
};

export type Album = {
  slug: string;
  title: string;
  edition: string;
  kind: "photo" | "video";
  /** Derived from `images`, never typed by hand, so it cannot drift. */
  count: number;
  cover: Media;
  images?: Media[];
};

export type PressPrint = {
  publication: string;
  headline: string;
  date: string;
  url: string;
};

export type PressVideo = {
  provider: "youtube" | "vimeo";
  /** Video id only — the embed component builds the privacy-friendly URL. */
  id: string;
  title: string;
  outlet: string;
  date: string;
  /**
   * Still shown before play. Stored locally rather than pulled from the video
   * host, so the page needs no third-party request until someone presses play.
   */
  poster?: Media;
};

export type Person = {
  name: string;
  role: string;
  organisation?: string;
  /** Paragraphs, rendered in order. */
  bio?: string[];
  photo: Media;
};

export type Board = {
  slug: string;
  name: string;
  blurb: string;
  members: Person[];
};

export type Associate = {
  name: string;
  kind?: string;
  since?: string;
  logo?: Media;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  organisation: string;
};

export type Counter = {
  label: string;
  value: number;
  /** Rendered after the animated number, e.g. "+" or "K". */
  suffix?: string;
  note: string;
};
