import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Reveal } from "@/components/reveal";
import { Container, Section, SectionHead } from "@/components/section";
import { csr } from "@/content/csr";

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
    </>
  );
}
