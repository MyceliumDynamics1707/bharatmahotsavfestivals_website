import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { VideoEmbed } from "@/components/video-embed";
import { Reveal } from "@/components/reveal";
import { EmptyState } from "@/components/empty-state";
import { Container, Section, SectionHead } from "@/components/section";
import { printCoverage, videoCoverage } from "@/content/press";

export const metadata: Metadata = {
  title: "Press",
  description: "Print and broadcast coverage of Bharat Mahotsav.",
};

export default function PressPage() {
  const hasAny = printCoverage.length > 0 || videoCoverage.length > 0;

  return (
    <>
      <PageHero
        eyebrow="Press"
        title="Coverage."
        lede="Print and broadcast coverage of Bharat Mahotsav editions worldwide."
        meta={
          hasAny
            ? [
                { label: "Print", value: String(printCoverage.length) },
                { label: "Video", value: String(videoCoverage.length) },
              ]
            : undefined
        }
      />

      {!hasAny ? (
        <EmptyState
          title="Coverage is being compiled"
          note="Press cuttings and broadcast links have not been supplied yet. Video is embedded from YouTube by link, so nothing needs to be uploaded."
        />
      ) : null}

      {printCoverage.length ? (
        <Section id="print" className="!pt-0">
          <Container>
            <SectionHead eyebrow="Print" title="In print." />

            <ul className="border-t border-hairline">
              {printCoverage.map((item, i) => (
                <Reveal key={`${item.headline}-${i}`} delay={Math.min(i, 5) * 50} as="li">
                  <a
                    href={item.url}
                    className="group grid gap-2 border-b border-hairline py-7 md:grid-cols-12 md:items-baseline md:gap-6"
                  >
                    <span className="mono-label text-muted md:col-span-2">{item.date}</span>
                    <span className="mono-label text-secondary md:col-span-3">
                      {item.publication}
                    </span>
                    <span className="text-[1.0625rem] leading-snug md:col-span-6">
                      {item.headline}
                    </span>
                    <span
                      className="text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-ink md:col-span-1 md:text-right"
                      aria-hidden
                    >
                      →
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {videoCoverage.length ? (
        <Section id="video" tone="ink">
          <Container>
            <SectionHead
              eyebrow="Video"
              title="On screen."
              lede="Players load only when you press play — nothing is requested from YouTube or Vimeo before that."
              tone="ink"
            />

            <div className="grid gap-10 sm:grid-cols-2">
              {videoCoverage.map((video, i) => (
                <Reveal key={video.id} delay={(i % 2) * 80}>
                  <VideoEmbed video={video} />
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
