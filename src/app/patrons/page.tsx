import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { MediaFrame } from "@/components/media-frame";
import { Container, Eyebrow, Section } from "@/components/section";
import { patronSections } from "@/content/patrons";

export const metadata: Metadata = {
  title: "Patrons",
  description: "Global Council of Governing Patrons guiding Bharat Mahotsav.",
};

export default function PatronsPage() {
  const total = patronSections.reduce((sum, s) => sum + s.members.length, 0);

  return (
    <>
      <PageHero
        eyebrow="Patrons"
        title="Global Council of Governing Patrons."
        lede="Distinguished patrons guiding and championing Bharat Mahotsav."
        meta={[
          { label: "Councils", value: String(patronSections.length) },
          { label: "Patrons", value: String(total) },
        ]}
      />

      <Section className="!pt-0">
        <Container>
          <div className="border-b border-hairline">
            {patronSections.map((section, idx) => (
              <details
                key={section.slug}
                id={section.slug}
                className="group border-t border-hairline"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-8 md:py-11 [&::-webkit-details-marker]:hidden">
                  <div>
                    <Eyebrow>{String(idx + 1).padStart(2, "0")}</Eyebrow>
                    <h2 className="display mt-4 text-[clamp(1.75rem,4vw,2.75rem)] transition-colors group-hover:text-indigo">
                      {section.title}
                    </h2>
                  </div>

                  <div className="flex shrink-0 items-center gap-4 md:gap-6">
                    <span className="mono-label hidden text-muted sm:inline">
                      {section.members.length}{" "}
                      {section.members.length === 1 ? "patron" : "patrons"}
                    </span>
                    <span
                      aria-hidden
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-strong text-lg leading-none text-ink transition-transform duration-300 group-open:rotate-45 group-hover:border-ink"
                    >
                      +
                    </span>
                  </div>
                </summary>

                <div className="pb-14 pt-2 md:pb-20">
                  {section.members.length ? (
                    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
                      {section.members.map((patron) => (
                        <li key={patron.name}>
                          <MediaFrame
                            media={patron.photo ?? { alt: patron.name, caption: "Portrait — 4:5" }}
                            ratio="4 / 5"
                            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                          />
                          <p className="mt-4 text-[1.0625rem] font-medium">{patron.name}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="rounded-[var(--radius-panel)] border border-dashed border-hairline-strong px-8 py-12 text-center">
                      <p className="text-[0.9375rem] text-muted">Patrons to follow.</p>
                    </div>
                  )}
                </div>
              </details>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
