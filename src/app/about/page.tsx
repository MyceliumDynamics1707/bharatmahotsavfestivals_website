import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { ArrowLink, Container, Section, SectionHead } from "@/components/section";
import { site } from "@/content/site";
import { programmes } from "@/content/programmes";
import { getEditions } from "@/content/editions";

export const metadata: Metadata = {
  title: "About",
  description: site.lede,
};

export default async function AboutPage() {
  const editions = await getEditions();
  const countries = new Set(editions.map((e) => e.country));
  const earliest = editions[editions.length - 1]?.year ?? "";

  return (
    <>
      <PageHero
        eyebrow="About"
        title="A Festival of One India."
        lede={site.about}
        meta={[
          { label: "Since", value: earliest },
          { label: "Editions", value: String(editions.length) },
          { label: "Countries", value: String(countries.size) },
        ]}
      />

      <Section className="!pt-0">
        <Container>
          <Reveal>
            <MediaFrame
              media={{
                src: "/images/guildhall-reception.webp",
                alt: "Bharat Mahotsav reception in a historic London hall",
              }}
              ratio="16 / 9"
              sizes="100vw"
            />
          </Reveal>
        </Container>
      </Section>

      {/* Each programme gets its own anchored block. */}
      {programmes.map((programme) => (
        <Section key={programme.slug} id={programme.slug} className="border-t border-hairline">
          <Container>
            <div className="grid gap-10 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-4">
                <Reveal>
                  <span
                    className={`mono-label inline-block rounded-full px-2.5 py-1 ${
                      programme.honours
                        ? "bg-marigold/15 text-marigold-deep"
                        : "bg-indigo/10 text-indigo"
                    }`}
                  >
                    {programme.abbr}
                  </span>
                </Reveal>
                <Reveal delay={60}>
                  <h2 className="display mt-5 text-[clamp(2rem,4.6vw,3.1rem)]">{programme.name}</h2>
                </Reveal>
                <Reveal delay={100}>
                  <p className="mono-label mt-3 text-muted">{programme.tagline}</p>
                </Reveal>
              </div>

              <div className="md:col-span-8">
                <Reveal delay={120}>
                  <p className="max-w-2xl text-[1.125rem] leading-relaxed">{programme.blurb}</p>
                </Reveal>

                {/* EduCon has no destination yet, so it gets no dead link. */}
                {!programme.href.startsWith("/about#") || programme.external ? (
                  <Reveal delay={180}>
                    <div className="mt-8 flex flex-wrap gap-3">
                      {!programme.href.startsWith("/about#") ? (
                        <ArrowLink href={programme.href}>
                          {programme.slug === "bharat-gaurav-samman"
                            ? "See the honours list"
                            : programme.slug === "airwalks"
                              ? "See the designers"
                              : "Read more"}
                        </ArrowLink>
                      ) : null}
                      {programme.external ? (
                        <ArrowLink href={programme.external.href} external>
                          {programme.external.label}
                        </ArrowLink>
                      ) : null}
                    </div>
                  </Reveal>
                ) : null}

                <Reveal delay={220}>
                  <div className="mt-10">
                    <MediaFrame
                      media={programme.image}
                      ratio="16 / 9"
                      sizes="(min-width: 768px) 66vw, 100vw"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </Container>
        </Section>
      ))}

      <Section tone="ink">
        <Container>
          <SectionHead
            eyebrow="Editions"
            title="Every edition, on the record."
            lede="Venues, dates and figures are published per edition and stay up after the floor closes."
            action={{ label: "Open the archive", href: "/editions" }}
            tone="ink"
          />

          <ul className="grid gap-px overflow-hidden rounded-[var(--radius-panel)] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {editions.map((edition) => (
              <li key={edition.slug}>
                <Link
                  href={`/editions/${edition.slug}`}
                  className="group flex h-full flex-col justify-between gap-8 bg-ink p-7 transition-colors hover:bg-ink-soft"
                >
                  <div>
                    <p className="mono-label text-white/40">{edition.series || edition.country}</p>
                    <p className="display mt-3 text-[1.6rem]">{edition.city || edition.country}</p>
                    <p className="mt-1 text-sm text-white/50">{edition.dates}</p>
                  </div>
                  <p className="display text-[2.4rem] tabular-nums text-white/25 transition-colors group-hover:text-white/60">
                    {edition.year}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
