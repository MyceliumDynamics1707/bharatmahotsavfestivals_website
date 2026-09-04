import type { Album } from "./types";
import { getStories, withFallback } from "@/storyblok/fetch";
import { mapAlbum, type SbAlbum } from "@/storyblok/map";

const img = (name: string, alt: string) => ({ src: `/images/${name}.webp`, alt });

/**
 * Built from the 30 photographs supplied in /content/homepage pics, grouped by
 * subject. Counts are derived from the arrays, so they always match what is
 * actually here.
 *
 * The editions document notes the full archive is "available on the hard drive
 * in separate folders" — per-edition albums can be added once that arrives, or
 * uploaded straight into Storyblok.
 */
const albumSource = [
  {
    slug: "new-york-2023",
    title: "New York 2023",
    edition: "Bharat Mahotsav New York",
    kind: "photo" as const,
    images: [
      img("ny-red-carpet-procession", "Red carpet procession through Times Square"),
      img("ny-red-carpet-walk", "Walking the red carpet at Times Square"),
      img("times-square-crowd", "Crowds gathered at Times Square, New York"),
      img("times-square-audience", "Audience seated at Times Square"),
      img("ny-stage-award", "Award presented on the New York stage"),
      img("new-york-honours", "Honours presentation, Bharat Mahotsav New York"),
      img("ny-stage-group", "Guests on stage in New York"),
      img("ny-stage-banner", "The Bharat Mahotsav stage in New York"),
      img("ny-stage-ensemble", "Ensemble on the New York stage"),
      img("new-york-panel", "Panel session on stage in New York"),
    ],
  },
  {
    slug: "honours-ceremonies",
    title: "Honours & ceremonies",
    edition: "Across editions",
    kind: "photo" as const,
    images: [
      img("samman-recipients-stage", "Bharat Gaurav Sanman recipients on stage"),
      img("honours-presentation", "Honours presentation at a festival reception"),
      img("samman-presentation", "Sanman presented before the gathering"),
      img("london-2023-honours", "Honours presentation, Bharat Mahotsav London"),
      img("award-group-red", "Recipients with their citations"),
      img("dignitaries-portrait", "Dignitaries at the festival"),
      img("royal-audience", "Presentation to visiting dignitaries"),
    ],
  },
  {
    slug: "airwalks-runway",
    title: "Airwalks runway",
    edition: "Across editions",
    kind: "photo" as const,
    images: [
      img("rina-dhaka-gown", "Airwalks runway, Rina Dhaka collection"),
      img("runway-coral-ruffle", "Airwalks runway, ruffled coral gown"),
      img("runway-gold-drape", "Airwalks runway, draped gold ensemble"),
      img("runway-finale-gold", "Airwalks finale walk"),
      img("runway-couple", "Paired walk in ethnic couture"),
      img("models-ethnic-pair", "Models in ethnic wear"),
    ],
  },
  {
    slug: "culture-performance",
    title: "Culture & performance",
    edition: "Across editions",
    kind: "photo" as const,
    images: [
      img("classical-dancer", "Classical dancer performing at the festival"),
      img("confluence-ensemble", "Performers at a Confluence presentation"),
      img("performers-ensemble", "Full ensemble on stage"),
      img("host-address", "Host addressing the audience"),
      img("stage-hosts", "Hosts on stage"),
    ],
  },
  {
    slug: "summits-delegations",
    title: "Summits & delegations",
    edition: "Across editions",
    kind: "photo" as const,
    images: [
      img("guildhall-reception", "Reception in a historic London hall"),
      img("magazine-launch", "Delegates at a publication launch"),
      img("marquee-handshake", "Delegates meeting at the summit marquee"),
      img("london-eye-delegation", "Delegation on the South Bank, London"),
      img("delegates-marquee", "Delegates at the summit marquee"),
      img("dream-poster-launch", "Poster launch on stage"),
      img("delegates-room", "Delegates assembled indoors"),
      img("speaker-outdoors", "Speaker addressing an outdoor gathering"),
    ],
  },
];

export const albums: Album[] = albumSource.map((a) => ({
  slug: a.slug,
  title: a.title,
  edition: a.edition,
  kind: a.kind,
  count: a.images.length,
  cover: a.images[0],
  images: a.images,
}));

/**
 * Reads albums from Storyblok when a space is connected, and falls back to the
 * list above when it is not.
 */
export async function getAlbums(): Promise<Album[]> {
  const stories = await getStories<SbAlbum>("gallery/");
  return withFallback(stories.map(mapAlbum), albums, "gallery/");
}
