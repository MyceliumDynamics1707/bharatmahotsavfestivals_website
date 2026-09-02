import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { Container, Section, SectionHead } from "@/components/section";
import { csr } from "@/content/csr";
import { albumCover, confluenceAlbums } from "@/content/photos";

export const metadata: Metadata = {
  title: "CSR — Confluence",
  description: csr.lede,
};

export default function CsrPage() {
  return (
    <>
      <PageHero
        eyebrow="CSR"
        title={csr.title}
        lede={csr.lede}
      />

      <Section className="!pt-0">
        <Container>
          <Reveal>
            <MediaFrame
              media={{ src: "/images/confluence-ensemble.webp", alt: "Performers at a Confluence presentation" }}
              ratio="16 / 9"
              sizes="100vw"
            />
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-12 max-w-2xl text-[1.125rem] leading-relaxed">{csr.blurb}</p>
          </Reveal>
        </Container>
      </Section>

      <Section className="border-t border-hairline">
        <Container>
          <SectionHead
            eyebrow="Programmes"
            title="Four commitments, every edition."
            lede="Each is funded from the host edition's floor revenue and reported once the programme closes."
          />

          <div className="grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-hairline bg-hairline sm:grid-cols-2">
            {csr.programmes.map((programme, i) => (
              <Reveal key={programme.title} delay={i * 70}>
                <div className="flex h-full flex-col gap-4 bg-paper-raised p-8 md:p-10">
                  <span className="mono-label text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display text-[1.6rem]">{programme.title}</h3>
                  <p className="text-[0.9375rem] leading-relaxed text-secondary">
                    {programme.blurb}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Confluence's own 2017 programme, from the photo archive. These four
          predate the Mahotsav editions, so they sit here rather than there. */}
      {confluenceAlbums.length ? (
        <Section className="border-t border-hairline">
          <Container>
            <SectionHead
              eyebrow="On the ground"
              title="Where it started."
              lede="Confluence's own events, photographed in 2017 — before the Mahotsav took the work abroad."
              action={{ label: "The whole archive", href: "/gallery#archive" }}
            />

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {confluenceAlbums.map((album, i) => (
                <Reveal key={album.slug} delay={i * 70}>
                  <Link href={`/gallery/${album.slug}`} className="group block">
                    <div className="overflow-hidden rounded-[var(--radius-card)]">
                      <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                        <MediaFrame
                          media={albumCover(album)}
                          ratio="4 / 5"
                          sizes="(min-width: 768px) 25vw, 50vw"
                        />
                      </div>
                    </div>

                    <p className="mt-4 font-medium">{album.title}</p>
                    <p className="mono-label mt-1.5 text-muted">
                      {album.photos.length} photographs
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Confluence is a separate organisation with its own site. */}
      <Section className="border-t border-hairline !py-14 md:!py-16">
        <Container>
          <a
            href={csr.href}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex flex-wrap items-baseline justify-between gap-4"
          >
            <span>
              <span className="mono-label text-secondary">Confluence</span>
              <span className="display mt-3 block text-[clamp(1.4rem,3.4vw,2.1rem)]">
                Visit confluencengo.com
              </span>
              <span className="mt-3 block max-w-xl text-[0.9375rem] leading-relaxed text-secondary">
                The full programme, current projects and ways to support the work.
              </span>
            </span>
            <span
              className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink"
              aria-hidden
            >
              ↗
            </span>
          </a>
        </Container>
      </Section>

    </>
  );
}
