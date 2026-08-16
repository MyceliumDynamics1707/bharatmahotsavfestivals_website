import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { Container, Section } from "@/components/section";
import { getAlbums } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos and video from every Bharat Mahotsav edition.",
};

export default async function GalleryPage() {
  const albums = await getAlbums();
  const photos = albums.filter((a) => a.kind === "photo");
  const videos = albums.filter((a) => a.kind === "video");

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Photos and video."
        lede="Grouped by edition. Photo albums open as a lightbox; video albums open the player."
        meta={[
          { label: "Albums", value: String(albums.length) },
          { label: "Photos", value: String(photos.reduce((n, a) => n + a.count, 0)) },
          { label: "Clips", value: String(videos.reduce((n, a) => n + a.count, 0)) },
        ]}
      />

      <Section className="!pt-0">
        <Container>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {albums.map((album, i) => (
              <Reveal key={album.slug} delay={(i % 4) * 70}>
                <a href={`#${album.slug}`} id={album.slug} className="group block">
                  <div className="relative overflow-hidden rounded-[var(--radius-card)]">
                    <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                      <MediaFrame
                        media={album.cover}
                        ratio="4 / 5"
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                      />
                    </div>

                    <span className="mono-label absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-ink backdrop-blur">
                      {album.kind === "video" ? "Video" : "Photo"}
                    </span>
                  </div>

                  <p className="mt-4 font-medium">{album.title}</p>
                  <p className="mono-label mt-1.5 text-muted">
                    {album.edition} · {album.count} {album.kind === "video" ? "clips" : "photos"}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
