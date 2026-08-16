import type { PressPrint, PressVideo } from "./types";

/**
 * Print coverage — awaiting content.
 *
 * The client documents list PRESS as a section but supply no cuttings. The page
 * renders an empty state rather than placeholder headlines, which on a live
 * site would read as real coverage.
 */
export const printCoverage: PressPrint[] = [];

/**
 * The four videos embedded on bharatmahotsavfestivals.com, from the festival's
 * own YouTube channel (@bharat_mahotsav). Titles are the real ones, read from
 * YouTube rather than written here.
 *
 * Nothing is uploaded — <VideoEmbed /> builds the URL from the id and loads the
 * player only once a viewer presses play. To add more, paste the id from a
 * YouTube URL (the part after `v=`).
 */
export const videoCoverage: PressVideo[] = [
  {
    provider: "youtube",
    id: "KI3zhIG5gHo",
    poster: { src: "/images/video-KI3zhIG5gHo.webp", alt: "Bharat Mahotsav on 'Out and About', part one" },
    title: "Bharat Mahotsav's Global Recognition on 'Out and About' — Part 1",
    outlet: "Out and About",
    date: "London 2024",
  },
  {
    provider: "youtube",
    id: "oRfo3mRXjpc",
    poster: { src: "/images/video-oRfo3mRXjpc.webp", alt: "Bharat Mahotsav on 'Out and About', part two" },
    title: "Bharat Mahotsav's Global Recognition on 'Out and About' — Part 2",
    outlet: "Out and About",
    date: "London 2024",
  },
  {
    provider: "youtube",
    id: "Uxt4JaYZQTk",
    poster: { src: "/images/video-Uxt4JaYZQTk.webp", alt: "Times Square celebrates the Festival of One India" },
    title: "Times Square celebrates the Festival of One India",
    outlet: "Bharat Mahotsav",
    date: "New York 2023",
  },
  {
    provider: "youtube",
    id: "Bq9ia5yfgHQ",
    poster: { src: "/images/video-Bq9ia5yfgHQ.webp", alt: "Bharat Mahotsav 2022 in London" },
    title: "Bharat Mahotsav 2022 — London",
    outlet: "Bharat Mahotsav",
    date: "London 2022",
  },
];
