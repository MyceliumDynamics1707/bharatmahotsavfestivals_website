import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { Container, Section, SectionHead } from "@/components/section";
import { getEditions, getEdition, getEditionSlugs, placeOf } from "@/content/editions";
import { pressGroups } from "@/content/press";
import { albumForEdition } from "@/content/photos";
import { PhotoGrid } from "@/components/photo-grid";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getEditionSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const edition = await getEdition(slug);
  if (!edition) return { title: "Edition not found" };

  return { title: edition.title, description: edition.blurb };
}

export default async function EditionPage({ params }: Params) {
  const { slug } = await params;
  const editions = await getEditions();
  const edition = editions.find((e) => e.slug === slug);
  if (!edition) notFound();

  const index = editions.findIndex((e) => e.slug === slug);
  const next = editions[(index + 1) % editions.length];
  const press = pressGroups.find((group) => group.edition === slug);
  const album = albumForEdition(slug);
  // The cover already leads the page; the strip below shows the rest.
  const strip = album?.photos.filter((_, i) => i !== album.cover).slice(0, 12) ?? [];

  return (
    <>
      <PageHero
        eyebrow={[edition.series, placeOf(edition)].filter(Boolean).join(" · ")}
        title={edition.title}
        lede={edition.blurb}
        meta={[{ label: "Dates", value: edition.dates }, ...edition.stats]}
        breadcrumb={{ label: "All editions", href: "/editions" }}
      />

      <Section className="!pt-0">
        <Container>
          <Reveal>
            <MediaFrame media={edition.cover} ratio="16 / 9" sizes="100vw" priority />
          </Reveal>
        </Container>
      </Section>

      {/* Venue breakdowns were not supplied per edition, so this whole block
          stays out rather than rendering an empty "0 venues" heading. */}
      {edition.locations.length ? (
      <Section className="border-t border-hairline">
        <Container>
          <SectionHead
            eyebrow="Locations"
            title={`${edition.locations.length} venues across ${edition.city}.`}
            lede="Each venue ran its own programme; the honours evening always closes the edition."
          />

          <ol className="border-t border-hairline">
            {edition.locations.map((location, i) => (
              <Reveal key={location.venue} delay={i * 60} as="li">
                <div className="grid gap-4 border-b border-hairline py-7 md:grid-cols-12 md:items-baseline">
                  <span className="mono-label text-muted md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display text-[1.4rem] md:col-span-4">{location.name}</h3>
                  <p className="text-[0.9375rem] text-secondary md:col-span-4">{location.venue}</p>
                  <p className="mono-label text-muted md:col-span-3 md:text-right">
                    {location.dates}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>
      ) : null}

      {/* Shown only for the editions the photo archive actually covers. */}
      {album && strip.length ? (
        <Section id="photographs" className="border-t border-hairline">
          <Container>
            <SectionHead
              eyebrow="Photographs"
              title={`${album.photos.length} frames from this edition.`}
              action={
                album.photos.length > strip.length
                  ? { label: "See them all", href: `/gallery/${album.slug}` }
                  : undefined
              }
            />

            <PhotoGrid photos={strip} label={`${album.event}, ${album.place}`} />
          </Container>
        </Section>
      ) : null}

      {/* Shown only for the editions the press archive actually covers. */}
      {press ? (
        <Section className="border-t border-hairline !py-14 md:!py-16">
          <Container>
            <Link
              href={`/press#press-${press.slug}`}
              className="group flex flex-wrap items-baseline justify-between gap-4"
            >
              <span>
                <span className="mono-label text-secondary">In the press</span>
                <span className="display mt-3 block text-[clamp(1.4rem,3.4vw,2.1rem)]">
                  {press.clippings.length} cuttings from this edition
                </span>
              </span>
              <span
                className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink"
                aria-hidden
              >
                →
              </span>
            </Link>
          </Container>
        </Section>
      ) : null}

      <Section tone="ink" className="!py-16 md:!py-20">
        <Container>
          <Link href={`/editions/${next.slug}`} className="group flex flex-col gap-3">
            <span className="mono-label text-white/40">Next edition</span>
            <span className="display flex items-center gap-4 text-[clamp(1.8rem,5vw,3rem)]">
              {next.title}
              <span
                className="text-white/40 transition-transform duration-300 group-hover:translate-x-2"
                aria-hidden
              >
                →
              </span>
            </span>
            <span className="text-sm text-white/50">{next.dates}</span>
          </Link>
        </Container>
      </Section>
    </>
  );
}
