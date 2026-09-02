import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { PhotoGrid } from "@/components/photo-grid";
import { Container, Section } from "@/components/section";
import { albumBySlug, photoAlbums } from "@/content/photos";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return photoAlbums.map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const album = albumBySlug(slug);
  if (!album) return { title: "Album not found" };

  return {
    title: album.title,
    description: `${album.photos.length} photographs from ${album.event}, ${album.place}.`,
  };
}

export default async function AlbumPage({ params }: Params) {
  const { slug } = await params;
  const album = albumBySlug(slug);
  if (!album) notFound();

  const index = photoAlbums.findIndex((a) => a.slug === slug);
  const next = photoAlbums[(index + 1) % photoAlbums.length];

  return (
    <>
      <PageHero
        eyebrow={album.event}
        title={album.title}
        meta={[
          { label: "Place", value: album.place },
          { label: "Dates", value: album.dates },
          { label: "Photographs", value: String(album.photos.length) },
        ]}
        breadcrumb={{ label: "All events", href: "/gallery#archive" }}
      />

      <Section className="!pt-0">
        <Container>
          {album.sections ? (
            /* The Drive folder groups this event by venue, so the page does too.
               Each run keeps its own viewer, which reads better than paging
               through two unrelated venues in one sequence. */
            album.sections.map((section, i) => {
              const start = album.sections!
                .slice(0, i)
                .reduce((n, s) => n + s.count, 0);

              return (
                <section key={section.title} className="pt-14 first:pt-0">
                  <div className="mb-8 flex flex-col gap-3 border-t border-hairline pt-7 md:flex-row md:items-baseline md:justify-between">
                    <h2 className="display text-[clamp(1.5rem,3vw,2.1rem)]">{section.title}</h2>
                    <p className="mono-label shrink-0 text-muted">
                      {section.count} {section.count === 1 ? "photograph" : "photographs"}
                    </p>
                  </div>

                  <PhotoGrid
                    photos={album.photos.slice(start, start + section.count)}
                    label={`${section.title}, ${album.place}`}
                  />
                </section>
              );
            })
          ) : (
            <PhotoGrid photos={album.photos} label={`${album.event}, ${album.place}`} />
          )}

          {album.edition ? (
            <Link
              href={`/editions/${album.edition}`}
              className="group mt-16 flex flex-wrap items-baseline justify-between gap-4 border-t border-hairline pt-8"
            >
              <span>
                <span className="mono-label text-secondary">The edition</span>
                <span className="display mt-3 block text-[clamp(1.4rem,3.4vw,2.1rem)]">
                  Read about {album.title}
                </span>
              </span>
              <span
                className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink"
                aria-hidden
              >
                →
              </span>
            </Link>
          ) : null}
        </Container>
      </Section>

      <Section tone="ink" className="!py-16 md:!py-20">
        <Container>
          <Link href={`/gallery/${next.slug}`} className="group flex flex-col gap-3">
            <span className="mono-label text-white/40">Next event</span>
            <span className="display flex items-center gap-4 text-[clamp(1.8rem,5vw,3rem)]">
              {next.title}
              <span
                className="text-white/40 transition-transform duration-300 group-hover:translate-x-2"
                aria-hidden
              >
                →
              </span>
            </span>
            <span className="text-sm text-white/50">
              {next.place} · {next.photos.length} photographs
            </span>
          </Link>
        </Container>
      </Section>
    </>
  );
}
