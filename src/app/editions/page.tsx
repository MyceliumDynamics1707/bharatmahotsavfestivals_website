import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { Container, Section } from "@/components/section";
import { getEditions, placeOf } from "@/content/editions";
import { albumForEdition } from "@/content/photos";

export const metadata: Metadata = {
  title: "Editions",
  description: "Every Bharat Mahotsav edition, with venues, dates and figures.",
};

export default async function EditionsPage() {
  const editions = await getEditions();
  const countries = new Set(editions.map((e) => e.country));
  const earliest = editions[editions.length - 1]?.year ?? "";

  return (
    <>
      <PageHero
        eyebrow="Editions"
        title="Where it has been."
        lede="Every edition of Bharat Mahotsav and its sister platforms, newest first — from the first Bharat Conclave in 2018 to London 2025."
        meta={[
          { label: "Editions", value: String(editions.length) },
          { label: "Countries", value: String(countries.size) },
          { label: "Since", value: earliest },
        ]}
      />

      <Section className="!pt-0">
        <Container>
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
            {editions.map((edition, i) => {
              const album = albumForEdition(edition.slug);
              // The cover is already the card's lead image, so the strip below
              // shows what else the edition holds rather than repeating it.
              const preview =
                album?.photos.filter((_, n) => n !== album.cover).slice(0, 4) ?? [];

              return (
              <Reveal key={edition.slug} delay={(i % 2) * 80}>
                <Link href={`/editions/${edition.slug}`} className="group block">
                  <div className="overflow-hidden rounded-[var(--radius-card)]">
                    <div className="transition-transform duration-500 group-hover:scale-[1.02]">
                      <MediaFrame
                        media={edition.cover}
                        ratio="16 / 10"
                        sizes="(min-width: 768px) 50vw, 100vw"
                      />
                    </div>
                  </div>

                  {album && preview.length ? (
                    <div className="mt-3 grid grid-cols-4 gap-3">
                      {preview.map(([id]) => (
                        <div
                          key={id}
                          className="overflow-hidden rounded-[10px] opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                        >
                          <MediaFrame
                            media={{ src: `drive:${id}`, alt: "" }}
                            ratio="1 / 1"
                            sizes="(min-width: 768px) 12vw, 24vw"
                          />
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <div className="mt-6 flex items-start justify-between gap-6">
                    <div>
                      <p className="mono-label text-muted">
                        {[edition.series, edition.dates].filter(Boolean).join(" · ")}
                      </p>
                      <h2 className="display mt-3 text-[clamp(1.6rem,3vw,2.1rem)]">
                        {edition.title}
                      </h2>
                      <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-secondary">
                        {edition.blurb ?? placeOf(edition)}
                      </p>
                    </div>
                    <p className="display shrink-0 text-[2.6rem] tabular-nums text-hairline-strong transition-colors group-hover:text-ink">
                      {edition.year}
                    </p>
                  </div>

                  <dl
                    className={`flex flex-wrap gap-x-8 gap-y-2 ${
                      edition.stats.length || album ? "mt-6 border-t border-hairline pt-5" : ""
                    }`}
                  >
                    {edition.stats.map((stat) => (
                      <div key={stat.label} className="flex items-baseline gap-2">
                        <dt className="mono-label text-muted">{stat.label}</dt>
                        <dd className="text-sm tabular-nums">{stat.value}</dd>
                      </div>
                    ))}
                    {album ? (
                      <div className="flex items-baseline gap-2">
                        <dt className="mono-label text-muted">Photographs</dt>
                        <dd className="text-sm tabular-nums">{album.photos.length}</dd>
                      </div>
                    ) : null}
                  </dl>
                </Link>
              </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>
    </>
  );
}
