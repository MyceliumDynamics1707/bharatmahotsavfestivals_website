import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { Container, Section, SectionHead } from "@/components/section";
import { getEditions, getEdition, getEditionSlugs, placeOf } from "@/content/editions";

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
