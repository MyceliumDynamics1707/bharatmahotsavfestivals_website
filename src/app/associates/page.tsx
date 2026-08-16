import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { Container, Section } from "@/components/section";
import { associates, supportersSheet } from "@/content/associates";

export const metadata: Metadata = {
  title: "Associates",
  description: "Institutions, councils and partners that stand with Bharat Mahotsav.",
};

export default function AssociatesPage() {
  return (
    <>
      <PageHero
        eyebrow="Associates"
        title="Who stands with the festival."
        lede="The institutions, media houses and trusts that support Bharat Mahotsav."
        meta={[{ label: "Associates", value: String(associates.length) }]}
      />

      <Section className="!pt-0">
        <Container>
          <div className="grid grid-cols-2 overflow-hidden rounded-[var(--radius-panel)] border border-hairline bg-paper-raised sm:grid-cols-3 lg:grid-cols-4 [&>*]:border-b [&>*]:border-r [&>*]:border-hairline">
            {associates.map((associate, i) => (
              <Reveal key={associate.name} delay={(i % 4) * 50}>
                <div className="flex h-full flex-col justify-between gap-8 bg-paper-raised p-7">
                  <div className="flex h-20 items-center justify-center">
                    {associate.logo?.src ? (
                      // Logos arrive in every shape, so they are contained
                      // rather than cropped, and centred in a fixed band.
                      <MediaFrame
                        media={associate.logo}
                        ratio="16 / 9"
                        className="!h-20 w-full !bg-transparent [&_img]:!object-contain"
                        sizes="(min-width: 1024px) 25vw, 50vw"
                      />
                    ) : (
                      <div className="media-placeholder flex h-14 w-full items-center justify-center rounded text-secondary">
                        <span className="mono-label opacity-60">Logo</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <p className="font-medium">{associate.name}</p>
                    {associate.kind ? (
                      <p className="mono-label mt-1.5 text-muted">{associate.kind}</p>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* The festival publishes its full supporter roster as one combined
          sheet. Shown as-is until the individual names are transcribed. */}
      <Section className="border-t border-hairline !pt-14">
        <Container>
          <Reveal>
            <p className="mono-label text-secondary">Previous supporters</p>
          </Reveal>
          <Reveal delay={60}>
            <div className="mt-8 max-w-2xl">
              <MediaFrame media={supportersSheet} ratio="3 / 4" sizes="(min-width: 768px) 60vw, 100vw" />
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
