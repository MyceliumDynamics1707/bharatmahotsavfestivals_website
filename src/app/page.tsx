import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/hero";
import { Counters } from "@/components/counters";
import { EditionsLedger } from "@/components/editions-ledger";
import { MediaFrame } from "@/components/media-frame";
import { VideoEmbed } from "@/components/video-embed";
import { Reveal } from "@/components/reveal";
import { Avatar } from "@/components/avatar";
import { ArrowLink, Button, Container, Section, SectionHead } from "@/components/section";
import { site } from "@/content/site";
import { programmes } from "@/content/programmes";
import { designers, airwalksIntro } from "@/content/airwalks";
import type { Participant } from "@/content/types";
import { awardsIntro, recipients } from "@/content/awards";
import { getEditions } from "@/content/editions";
import { albumCover, photoAlbums, photoCount } from "@/content/photos";
import { featuredClippings, videoCoverage } from "@/content/press";
import { boards } from "@/content/team";
import { associates } from "@/content/associates";
import { csr } from "@/content/csr";
import { testimonials } from "@/content/testimonials";

export default async function Home() {
  const editions = await getEditions();

  return (
    <>
      <Hero latest={editions[0]} />

      {/* Counters — scale, stated once, immediately after the hero. */}
      <Section className="border-t border-hairline !py-16 md:!py-20">
        <Container>
          <Counters />
        </Container>
      </Section>

      {/* About — the four programmes that run inside every edition. */}
      <Section id="about">
        <Container>
          <SectionHead
            eyebrow="About"
            title="One festival, four things happening at once."
            lede={site.lede}
            action={{ label: "Read the full story", href: "/about" }}
          />

          <div className="grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-hairline bg-hairline sm:grid-cols-2">
            {programmes.map((programme, i) => (
              <Reveal key={programme.slug} delay={i * 70}>
                <Link
                  href={programme.href}
                  className="group flex h-full flex-col bg-paper-raised p-8 transition-colors hover:bg-white md:p-10"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`mono-label rounded-full px-2.5 py-1 ${
                        programme.honours
                          ? "bg-marigold/15 text-marigold-deep"
                          : "bg-indigo/10 text-indigo"
                      }`}
                    >
                      {programme.abbr}
                    </span>
                    <span
                      className="text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-ink"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>

                  <h3 className="display mt-8 text-[1.75rem]">{programme.name}</h3>
                  <p className="mono-label mt-2 text-muted">{programme.tagline}</p>
                  <p className="mt-5 text-[0.9375rem] leading-relaxed text-secondary">
                    {programme.blurb}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Editions — the signature ledger, on ink so it reads as the archive. */}
      <Section id="editions" tone="ink">
        <Container>
          <SectionHead
            eyebrow="Editions"
            title="Where it has been."
            lede={`${editions.length} editions since ${
              editions[editions.length - 1].year
            }, across ${new Set(editions.map((e) => e.country)).size} countries.`}
            action={{ label: "All editions", href: "/editions" }}
            tone="ink"
          />
          <EditionsLedger editions={editions} />
        </Container>
      </Section>

      {/* Airwalks */}
      <Section id="airwalks">
        <Container>
          <SectionHead
            eyebrow="Airwalks"
            title={airwalksIntro.quote}
            lede={airwalksIntro.blurb}
            action={{ label: "See the designers", href: "/airwalks" }}
          />

          <div className="grid gap-8 md:grid-cols-12 md:gap-10">
            <Reveal className="md:col-span-5">
              <MediaFrame
                media={{
                  src: "/images/runway-gold-drape.webp",
                  alt: "Airwalks runway, draped gold ensemble",
                }}
                ratio="4 / 5"
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            </Reveal>

            <div className="md:col-span-7">
              <TrackList title="Our designers" count={designers.length} people={designers.slice(0, 6)} />
            </div>
          </div>
        </Container>
      </Section>

      {/* Awards — the only place marigold appears. */}
      <Section id="awards" className="border-t border-hairline">
        <Container>
          <SectionHead
            eyebrow="Awards"
            title={awardsIntro.title}
            lede={awardsIntro.quote}
            action={{ label: "Full honours list", href: "/awards" }}
            accent="marigold"
          />

          <div className="grid gap-x-10 gap-y-px overflow-hidden rounded-[var(--radius-panel)] border border-hairline bg-hairline md:grid-cols-2">
            {recipients.slice(0, 8).map((recipient, i) => (
              <Reveal key={recipient.name} delay={i * 40}>
                <Link
                  href="/awards#recipients"
                  className="group flex h-full items-baseline justify-between gap-6 bg-paper-raised px-8 py-7 transition-colors hover:bg-white"
                >
                  <div className="flex items-center gap-4">
                    <Avatar name={recipient.name} photo={recipient.photo} size={46} accent="marigold" />
                    <div>
                      <h3 className="display text-[1.35rem] transition-colors group-hover:text-marigold-deep">
                        {recipient.name}
                      </h3>
                      {recipient.title ? (
                        <p className="mt-1.5 text-sm leading-snug text-secondary">
                          {recipient.title}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mono-label mt-8 text-muted">
              {recipients.length} honourees recognised to date
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Gallery */}
      <Section id="gallery">
        <Container>
          <SectionHead
            eyebrow="Gallery"
            title="Photos and video, edition by edition."
            lede={`${photoCount} photographs across ${photoAlbums.length} events, from 2017 onwards.`}
            action={{ label: "Open the gallery", href: "/gallery" }}
          />

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {photoAlbums.slice(0, 4).map((album, i) => (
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
                    {album.place} · {album.photos.length} photos
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Press — hidden entirely until coverage is supplied. */}
      {featuredClippings.length || videoCoverage.length ? (
      <Section id="press" tone="ink">
        <Container>
          <SectionHead
            eyebrow="Press"
            title="Print and broadcast."
            action={{ label: "All coverage", href: "/press" }}
            tone="ink"
          />

          <div className="grid gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <p className="mono-label mb-6 text-white/40">Print</p>
              {/* Cropped to the top of each cutting, which is where the
                  masthead and headline sit — the full scans are on /press. */}
              <Link href="/press#cuttings" className="group grid grid-cols-2 gap-4">
                {featuredClippings.map((clipping) => (
                  <figure key={clipping.src}>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-card)] bg-white">
                      <Image
                        src={clipping.src}
                        alt={clipping.alt}
                        fill
                        sizes="(min-width: 768px) 20vw, 45vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    {clipping.outlet ? (
                      <figcaption className="mono-label mt-3 text-white/40">
                        {clipping.outlet}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </Link>
            </div>

            <div className="md:col-span-7">
              <p className="mono-label mb-6 text-white/40">Video</p>
              <div className="grid gap-8 sm:grid-cols-2">
                {videoCoverage.slice(0, 2).map((video) => (
                  <VideoEmbed key={video.id} video={video} />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>
      ) : null}

      {/* Team */}
      <Section id="team">
        <Container>
          <SectionHead
            eyebrow="Team"
            title="Mentors & curators."
            lede="The founders and directors who shape each edition of the Mahotsav."
            action={{ label: "Read their stories", href: "/team" }}
          />

          <div className="grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {boards[0].members.map((member, i) => (
              <Reveal key={member.name} delay={i * 60}>
                <Link
                  href={`/team#${boards[0].slug}`}
                  className="group flex h-full flex-col justify-between gap-10 bg-paper-raised p-8 transition-colors hover:bg-white"
                >
                  <div>
                    <div className="flex items-center gap-4">
                      <Avatar name={member.name} photo={member.photo} size={52} />
                      <h3 className="display text-[1.4rem]">{member.name}</h3>
                    </div>
                    <p className="mt-4 text-base leading-relaxed text-secondary">{member.role}</p>
                  </div>
                  <p className="mono-label text-muted">{member.organisation ?? ""}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Associates — hidden until at least one supporter is on record. */}
      {associates.length ? (
      <Section id="associates" className="border-t border-hairline">
        <Container>
          <SectionHead
            eyebrow="Associates"
            title="Who stands with the festival."
            action={{ label: "All associates", href: "/associates" }}
          />

          <div className="grid grid-cols-2 overflow-hidden rounded-[var(--radius-panel)] border border-hairline bg-paper-raised sm:grid-cols-3 lg:grid-cols-4 [&>*]:border-b [&>*]:border-r [&>*]:border-hairline">
            {associates.slice(0, 8).map((associate, i) => (
              <Reveal key={`${associate.name}-${i}`} delay={i * 40}>
                <div className="flex h-full flex-col justify-between gap-8 bg-paper-raised p-6">
                  <div className="flex h-16 items-center justify-center">
                    {associate.logo?.src ? (
                      <MediaFrame
                        media={associate.logo}
                        ratio="16 / 9"
                        className="!h-16 w-full !bg-transparent [&_img]:!object-contain"
                        sizes="(min-width: 1024px) 25vw, 50vw"
                      />
                    ) : (
                      <div className="media-placeholder flex h-10 w-full items-center justify-center rounded text-secondary">
                        <span className="mono-label opacity-60">Logo</span>
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{associate.name}</p>
                    {associate.kind ? (
                      <p className="mono-label mt-1 text-muted">{associate.kind}</p>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      ) : null}

      {/* CSR — Confluence */}
      <Section id="csr">
        <Container>
          <div className="overflow-hidden rounded-[var(--radius-panel)] bg-ink-soft p-8 text-white md:p-14">
            <div className="grid gap-12 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-5">
                <Reveal>
                  <p className="mono-label flex items-center gap-2.5 text-white/50">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-indigo-lift" aria-hidden />
                    CSR
                  </p>
                </Reveal>
                <Reveal delay={60}>
                  <h2 className="display mt-5 text-[clamp(2rem,4.6vw,3.2rem)]">{csr.title}</h2>
                </Reveal>
                <Reveal delay={120}>
                  <p className="mt-6 text-[1.0625rem] leading-relaxed text-white/65">{csr.lede}</p>
                </Reveal>
                <Reveal delay={180}>
                  <div className="mt-10">
                    <ArrowLink href="/csr" tone="ink">
                      How Confluence works
                    </ArrowLink>
                  </div>
                </Reveal>
              </div>

              <div className="md:col-span-7">
                <div className="grid gap-x-10 sm:grid-cols-2">
                  {csr.programmes.map((programme, i) => (
                    <Reveal key={programme.title} delay={i * 60}>
                      <div className="border-t border-ink-line py-6">
                        <h3 className="font-medium">{programme.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/55">
                          {programme.blurb}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Testimonials — hidden until real quotes are supplied. */}
      {testimonials.length ? (
      <Section id="testimonials" className="border-t border-hairline">
        <Container>
          <SectionHead
            eyebrow="Testimonials"
            title="In their words."
            action={{ label: "Read all", href: "/testimonials" }}
          />

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((testimonial, i) => (
              <Reveal key={testimonial.quote} delay={i * 80}>
                <figure className="flex h-full flex-col justify-between gap-8 rounded-[var(--radius-card)] border border-hairline bg-paper-raised p-8">
                  <blockquote className="text-[1.0625rem] leading-relaxed">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption>
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="mono-label mt-1.5 text-muted">
                      {testimonial.role} · {testimonial.organisation}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      ) : null}

      {/* Contact */}
      <Section id="contact" className="!pb-28 md:!pb-40">
        <Container>
          <Reveal>
            <p className="mono-label text-secondary">Get in touch</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="display mt-6 max-w-4xl text-[clamp(2.4rem,7vw,5rem)]">
              Bring an edition to your city.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-secondary">
              For exhibiting, partnership, press accreditation or Bharat Gaurav Sanman nominations,
              write to us and say which edition you have in mind.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={`mailto:${site.email}`}>Write to us</Button>
              <Button href="/editions" variant="outline">
                Browse editions
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

function TrackList({
  title,
  count,
  people,
  className = "",
}: {
  title: string;
  count: number;
  people: Participant[];
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-4">
        <h3 className="display text-[1.5rem]">{title}</h3>
        <span className="mono-label tabular-nums text-muted">{count} total</span>
      </div>
      <ul>
        {people.map((person, i) => (
          <Reveal key={`${person.name}-${i}`} delay={i * 50} as="li">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-hairline py-4">
              <span className="font-medium">{person.name}</span>
              <span className="text-sm text-secondary">{person.role}</span>
              <span className="mono-label text-muted">{person.label ?? ""}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
