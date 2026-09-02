import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { Container, Section } from "@/components/section";
import { boards } from "@/content/team";

export const metadata: Metadata = {
  title: "Team",
  description: "The founders and directors behind Bharat Mahotsav.",
};

export default function TeamPage() {
  const total = boards.reduce((sum, board) => sum + board.members.length, 0);

  return (
    <>
      <PageHero
        eyebrow="Team"
        title="Mentors & curators."
        lede="The founders and directors who shape each edition of the Mahotsav."
        meta={[{ label: "People", value: String(total) }]}
      />

      {boards.map((board) => (
        <Section key={board.slug} id={board.slug} className="border-t border-hairline !pt-14 md:!pt-20">
          <Container>
            <div className="space-y-20 md:space-y-28">
              {board.members.map((member) => (
                <article key={member.name} className="grid gap-8 md:grid-cols-12 md:gap-12">
                  <Reveal className="md:col-span-4">
                    <MediaFrame
                      media={member.photo}
                      ratio="4 / 5"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                  </Reveal>

                  <div className="md:col-span-8">
                    <Reveal delay={60}>
                      <h2 className="display text-[clamp(1.9rem,4.4vw,2.8rem)]">{member.name}</h2>
                    </Reveal>
                    <Reveal delay={100}>
                      <p className="mono-label mt-3 text-[0.875rem] text-indigo">{member.role}</p>
                    </Reveal>
                    {member.organisation ? (
                      <Reveal delay={130}>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-secondary">
                          {member.organisation}
                        </p>
                      </Reveal>
                    ) : null}

                    <div className="mt-7 space-y-5">
                      {member.bio?.map((paragraph, i) => (
                        <Reveal key={i} delay={170 + i * 50}>
                          <p className="max-w-2xl text-[1.0625rem] leading-relaxed">{paragraph}</p>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </Section>
      ))}
    </>
  );
}
