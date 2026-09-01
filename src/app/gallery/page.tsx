import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { Container, Section, SectionHead } from "@/components/section";
import { getAlbums } from "@/content/gallery";
import { albumCover, photoAlbums, photoCount } from "@/content/photos";

export const metadata: Metadata = {
  title: "Gallery",
  description: "The festival's photographic archive, event by event, from 2017 onwards.",
};

export default async function GalleryPage() {
  const selections = await getAlbums();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="The archive."
        lede="Every event the festival has photographed, filed by the edition it belongs to."
        meta={[
          { label: "Events", value: String(photoAlbums.length) },
          { label: "Photographs", value: String(photoCount) },
          { label: "Earliest", value: "2017" },
        ]}
      />

      <Section id="archive" className="!pt-0">
        <Container>
          <SectionHead
            eyebrow="By event"
            title="Seventeen events."
            lede="Newest first. Open an event to see every frame from it."
          />

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {photoAlbums.map((album, i) => (
              <Reveal key={album.slug} delay={(i % 4) * 70}>
                <Link href={`/gallery/${album.slug}`} className="group block">
                  <div className="relative overflow-hidden rounded-[var(--radius-card)]">
                    <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                      <MediaFrame
                        media={albumCover(album)}
                        ratio="4 / 5"
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                      />
                    </div>

                    <span className="mono-label absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-ink backdrop-blur">
                      {album.photos.length}
                    </span>
                  </div>

                  <p className="mt-4 font-medium">{album.title}</p>
                  <p className="mono-label mt-1.5 text-muted">{album.place}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* The curated cuts that predate the archive — kept because they group by
          subject rather than by event, which the archive cannot do. */}
      {selections.length ? (
        <Section id="selections" className="border-t border-hairline">
          <Container>
            <SectionHead
              eyebrow="By subject"
              title="Selections."
              lede="Cross-edition cuts — the honours, the runway, the summits."
            />

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
              {selections.map((album, i) => (
                <Reveal key={album.slug} delay={(i % 4) * 70}>
                  <div id={album.slug} className="scroll-mt-24">
                    <div className="overflow-hidden rounded-[var(--radius-card)]">
                      <MediaFrame
                        media={album.cover}
                        ratio="4 / 5"
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                      />
                    </div>

                    <p className="mt-4 font-medium">{album.title}</p>
                    <p className="mono-label mt-1.5 text-muted">
                      {album.edition} · {album.count} {album.kind === "video" ? "clips" : "photos"}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
