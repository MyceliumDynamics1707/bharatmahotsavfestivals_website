import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { Container, Section } from "@/components/section";
import { Avatar } from "@/components/avatar";
import { awardsIntro, recipients } from "@/content/awards";
import { guests } from "@/content/guests";

export const metadata: Metadata = {
  title: "Bharat Gaurav Samman",
  description: awardsIntro.quote,
};

export default function AwardsPage() {
  return (
    <>
      <PageHero
        eyebrow="Awards"
        title={awardsIntro.title}
        lede={awardsIntro.blurb}
        accent="marigold"
        meta={[{ label: "Honourees", value: String(recipients.length) }]}
      />

      <Section className="!pt-0">
        <Container>
          <Reveal>
            <blockquote className="display max-w-3xl text-[clamp(1.5rem,3.6vw,2.4rem)] text-marigold-deep">
              “{awardsIntro.quote}”
            </blockquote>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-12">
              <MediaFrame
                media={{
                  src: "/images/samman-recipients-stage.webp",
                  alt: "Bharat Gaurav Samman recipients on stage",
                }}
                ratio="16 / 9"
                sizes="100vw"
              />
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section id="recipients" className="border-t border-hairline">
        <Container>
          <Reveal>
            <h2 className="display text-[clamp(1.9rem,4.4vw,2.8rem)]">The honours roll</h2>
          </Reveal>

          <ol className="mt-12 border-t border-hairline">
            {recipients.map((recipient, i) => (
              <Reveal key={recipient.name} delay={Math.min(i, 8) * 40} as="li">
                <div className="grid gap-2 border-b border-hairline py-7 md:grid-cols-12 md:items-center md:gap-6">
                  <span className="mono-label text-marigold md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex items-center gap-4 md:col-span-5">
                    <Avatar name={recipient.name} photo={recipient.photo} size={52} accent="marigold" />
                    <h3 className="display text-[1.5rem]">{recipient.name}</h3>
                  </div>
                  {recipient.title ? (
                    <p className="text-[0.9375rem] leading-snug text-secondary md:col-span-6">
                      {recipient.title}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal>
            <p className="mono-label mt-8 text-muted">
              Edition and year per honouree still to be confirmed
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* The guests are a separate honour, on their own page. */}
      {guests.length ? (
        <Section className="border-t border-hairline !py-14 md:!py-16">
          <Container>
            <Link
              href="/guests"
              className="group flex flex-wrap items-baseline justify-between gap-4"
            >
              <span>
                <span className="mono-label text-secondary">Honorary guests</span>
                <span className="display mt-3 block text-[clamp(1.4rem,3.4vw,2.1rem)]">
                  {guests.length} guests of honour the festival has hosted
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

    </>
  );
}
