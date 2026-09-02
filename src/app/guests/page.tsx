import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { Container, Section } from "@/components/section";
import { guests } from "@/content/guests";

export const metadata: Metadata = {
  title: "Honorary Guests",
  description:
    "Ministers, parliamentarians, diplomats and figures from business, sport and the arts who have joined an edition of Bharat Mahotsav as guests of honour.",
};

export default function GuestsPage() {
  return (
    <>
      <PageHero
        eyebrow="Honorary guests"
        title="Who the festival has hosted."
        lede="Ministers, parliamentarians, diplomats and figures from business, sport and the arts who have joined an edition as guests of honour."
        meta={[{ label: "Guests", value: String(guests.length) }]}
      />

      <Section className="!pt-0">
        <Container>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
            {guests.map((guest, i) => (
              <Reveal key={guest.name} delay={(i % 4) * 60} as="li">
                <div className="flex flex-col items-start gap-5">
                  <div className="w-full max-w-[150px] overflow-hidden rounded-full">
                    <MediaFrame
                      media={guest.photo}
                      ratio="1 / 1"
                      sizes="(min-width: 1024px) 150px, 30vw"
                    />
                  </div>
                  <div>
                    <h2 className="text-[1.0625rem] font-medium leading-snug">{guest.name}</h2>
                    {guest.role ? (
                      <p className="mt-2 text-[0.8125rem] leading-relaxed text-secondary">
                        {guest.role}
                      </p>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* The honours are a different thing entirely — say so, and link across. */}
      <Section tone="ink" className="!py-16 md:!py-20">
        <Container>
          <Link href="/awards" className="group flex flex-col gap-3">
            <span className="mono-label text-white/40">A separate honour</span>
            <span className="display flex items-center gap-4 text-[clamp(1.8rem,5vw,3rem)]">
              Bharat Gaurav Samman
              <span
                className="text-white/40 transition-transform duration-300 group-hover:translate-x-2"
                aria-hidden
              >
                →
              </span>
            </span>
            <span className="max-w-xl text-sm leading-relaxed text-white/50">
              The Samman is the festival&rsquo;s own award, presented to changemakers of
              distinction. Guests of honour are hosted at an edition; a few names appear on
              both lists.
            </span>
          </Link>
        </Container>
      </Section>
    </>
  );
}
