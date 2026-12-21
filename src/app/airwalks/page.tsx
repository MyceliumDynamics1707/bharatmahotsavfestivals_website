import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { Container, Section, SectionHead } from "@/components/section";
import { airwalksIntro, designers, students } from "@/content/airwalks";
import type { Participant } from "@/content/types";

export const metadata: Metadata = {
  title: "Airwalks",
  description: airwalksIntro.blurb,
};

export default function AirwalksPage() {
  return (
    <>
      <PageHero
        eyebrow="Airwalks — the fashion show"
        title={airwalksIntro.quote}
        lede={airwalksIntro.blurb}
        action={{ label: "Visit airwalks.in", href: airwalksIntro.href, external: true }}
        meta={[{ label: "Designers", value: String(designers.length) }]}
      />

      <Section className="!pt-0">
        <Container>
          <div className="grid gap-4 md:grid-cols-3 md:gap-6">
            <Reveal>
              <MediaFrame
                media={{ src: "/images/rina-dhaka-gown.webp", alt: "Airwalks runway, Rina Dhaka collection" }}
                ratio="4 / 5"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
            </Reveal>
            <Reveal delay={80} className="md:mt-10">
              <MediaFrame
                media={{ src: "/images/runway-coral-ruffle.webp", alt: "Airwalks runway, ruffled coral gown" }}
                ratio="4 / 5"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
            </Reveal>
            <Reveal delay={160}>
              <MediaFrame
                media={{ src: "/images/runway-finale-gold.webp", alt: "Airwalks finale walk" }}
                ratio="4 / 5"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
            </Reveal>
          </div>

          <Reveal delay={80}>
            <p className="mt-14 max-w-2xl text-[1.125rem] leading-relaxed">{airwalksIntro.mission}</p>
          </Reveal>
        </Container>
      </Section>

      <ParticipantSection
        id="designers"
        eyebrow={`${designers.length} designers`}
        title="Our designers"
        lede="Established labels and emerging names who have shown on the Airwalks runway."
        people={designers}
      />

      {/* The student track renders only once names are supplied, so the page
          never shows an empty section. */}
      {students.length ? (
        <ParticipantSection
          id="students"
          eyebrow={`${students.length} students`}
          title="Students"
          lede="Graduating cohorts, on the same stage as the established labels."
          people={students}
        />
      ) : null}
    </>
  );
}

function ParticipantSection({
  id,
  eyebrow,
  title,
  lede,
  people,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lede: string;
  people: Participant[];
}) {
  return (
    <Section id={id} className="border-t border-hairline">
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} lede={lede} />

        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {people.map((person, i) => (
            <Reveal key={person.name} delay={(i % 4) * 60} as="li">
              <MediaFrame
                media={person.photo ?? { alt: person.name, caption: "Portrait — 4:5" }}
                ratio="4 / 5"
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              />
              <p className="mt-4 text-[1.0625rem] font-medium">{person.name}</p>
              <p className="mt-1 text-sm text-secondary">{person.role}</p>
              {person.label ? (
                <p className="mono-label mt-1.5 text-muted">Label · {person.label}</p>
              ) : null}
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
