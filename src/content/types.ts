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
  /**
   * CSS object-position, for frames that must not centre-crop — a group
   * photograph cropped to a circle otherwise shows whoever stood in the middle.
   */
  focus?: string;
  /**
   * An exact square to cut out, for portraits taken from a group photograph.
   * `x` and `side` are fractions of the image's width, `y` of its height, and
   * `aspect` is width ÷ height. object-position cannot do this: on a 3:2 frame
   * a square crop still shows almost the whole picture.
   */
  crop?: { x: number; y: number; side: number; aspect: number };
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
  external?: { label: string; href: string };
  image: Media;
  /** Marks the honours thread so the marigold accent stays scoped to it. */
  honours?: boolean;
};

export type Recipient = {
  name: string;
  /** Their standing. Absent where none has been supplied yet. */
  title?: string;
  /**
   * A portrait. All sixteen have one now, but several are cut from group
   * photographs and carry a `crop`; <Avatar /> falls back to a monogram if a
   * future entry arrives without a picture.
   */
  photo?: Media;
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

/** One photograph in the Drive archive: `[file id, width, height]`. */
export type DrivePhoto = [id: string, width: number, height: number];

/**
 * A named group inside an album, mirroring the Drive folder the frames came
 * from. `count` partitions `photos` in order, so there is one list of frames
 * rather than two that could drift apart.
 */
export type PhotoAlbumSection = { title: string; count: number };

/** One event's photographs, as filed in the client's Drive folder. */
export type PhotoAlbum = {
  slug: string;
  /** Short label for the card, e.g. "London 2022". */
  title: string;
  /** The event's own name, as the festival gives it. */
  event: string;
  place: string;
  dates: string;
  /** Set where the album belongs to an edition, to link the two. */
  edition?: string;
  /** Index into `photos` of the frame that represents the album. */
  cover: number;
  photos: DrivePhoto[];
  /** Set where the Drive folder groups the event by venue or strand. */
  sections?: PhotoAlbumSection[];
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

/** One scanned cutting or screengrab from PRESS BHARAT MAHOTSAV.docx. */
export type PressClipping = {
  src: string;
  alt: string;
  /** Named only where the masthead on the cutting is legible. */
  outlet?: string;
  /** Intrinsic size, so the grid can lay out before the image loads. */
  width: number;
  height: number;
};

/** The cuttings filed under one heading in the press document. */
export type PressGroup = {
  slug: string;
  title: string;
  /** Omitted where the press document names no place for the heading. */
  place?: string;
  dates?: string;
  /** Set where the coverage belongs to an edition, to link the two. */
  edition?: string;
  clippings: PressClipping[];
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

/**
 * An honorary guest of the festival — a distinct list from the Bharat Gaurav
 * Sanman recipients, though a few people appear on both.
 */
export type Guest = {
  name: string;
  /** Absent where no designation is on record; the card omits the line. */
  role?: string;
  photo: Media;
};

export type Person = {
  name: string;
  role: string;
  organisation?: string;
  /** Paragraphs, rendered in order. */
  bio?: string[];
  photo: Media;
};

export type Patron = {
  name: string;
  photo?: Media;
};

export type PatronSection = {
  slug: string;
  title: string;
  members: Patron[];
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
