import type { Album, Edition, Location, Media } from "@/content/types";
import type { Story } from "./fetch";

/** Storyblok's asset field. An empty picker still returns an object. */
export type SbAsset = {
  filename?: string | null;
  alt?: string | null;
  title?: string | null;
};

export type SbLocation = {
  _uid: string;
  name?: string;
  venue?: string;
  city?: string;
  dates?: string;
};

export type SbStat = {
  _uid: string;
  label?: string;
  value?: string;
};

export type SbEdition = {
  year?: string;
  series?: string;
  title?: string;
  city?: string;
  country?: string;
  dates?: string;
  blurb?: string;
  cover?: SbAsset;
  locations?: SbLocation[];
  stats?: SbStat[];
};

export type SbAlbum = {
  title?: string;
  edition?: string;
  kind?: "photo" | "video";
  cover?: SbAsset;
  images?: SbAsset[];
};

/**
 * Storyblok returns `{ filename: "" }` rather than null for an empty asset, so
 * anything falsy has to collapse back to the placeholder frame.
 */
export function toMedia(asset: SbAsset | undefined, fallbackAlt: string, caption?: string): Media {
  const src = asset?.filename?.trim();
  return {
    src: src ? src : undefined,
    alt: asset?.alt?.trim() || fallbackAlt,
    caption,
  };
}

export function mapEdition(story: Story<SbEdition>): Edition {
  const c = story.content;

  const locations: Location[] = (c.locations ?? []).map((l) => ({
    name: l.name ?? "",
    venue: l.venue ?? "",
    city: l.city ?? c.city ?? "",
    dates: l.dates ?? "",
  }));

  return {
    // The story slug is the URL, so /editions/<slug> keeps working untouched.
    slug: story.slug,
    year: c.year ?? "",
    series: c.series ?? "",
    title: c.title || story.name,
    city: c.city ?? "",
    country: c.country ?? "",
    dates: c.dates ?? "",
    blurb: c.blurb ?? "",
    locations,
    stats: (c.stats ?? []).map((s) => ({ label: s.label ?? "", value: s.value ?? "" })),
    cover: toMedia(c.cover, c.title || story.name, "Edition cover — 16:9"),
  };
}

export function mapAlbum(story: Story<SbAlbum>): Album {
  const c = story.content;
  const images = (c.images ?? []).filter((a) => a?.filename);

  return {
    slug: story.slug,
    title: c.title || story.name,
    edition: c.edition ?? "",
    kind: c.kind === "video" ? "video" : "photo",
    // Derived from the uploaded assets rather than typed by hand, so the count
    // can never drift from what is actually in the album.
    count: images.length,
    cover: toMedia(c.cover ?? images[0], c.title || story.name, "Album cover — 4:5"),
  };
}
