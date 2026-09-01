import type { Media, PhotoAlbum } from "./types";
import { photoAlbums } from "./photos.data";

export { photoAlbums };

export const photoCount = photoAlbums.reduce((n, album) => n + album.photos.length, 0);

export function albumBySlug(slug: string): PhotoAlbum | undefined {
  return photoAlbums.find((album) => album.slug === slug);
}

/** The album filed against an edition, where the archive holds one. */
export function albumForEdition(edition: string): PhotoAlbum | undefined {
  return photoAlbums.find((album) => album.edition === edition);
}

/** An album's representative frame, as a `Media` the shared frames understand. */
export function albumCover(album: PhotoAlbum): Media {
  const [id] = album.photos[album.cover];
  return { src: `drive:${id}`, alt: `${album.event} — ${album.place}` };
}

/**
 * The four 2017 events are Confluence's own programme rather than editions of
 * the Mahotsav, so they are shown on the CSR page as well as in the archive.
 */
const CONFLUENCE = new Set([
  "confluence-2017",
  "the-shakti-2017",
  "coffee-with-ma-2017",
  "sparsh-2017",
]);

export const confluenceAlbums = photoAlbums.filter((album) => CONFLUENCE.has(album.slug));

/** Everything else: the festival's own editions and presentations. */
export const festivalAlbums = photoAlbums.filter((album) => !CONFLUENCE.has(album.slug));
