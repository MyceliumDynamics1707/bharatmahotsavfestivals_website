import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Container, Section } from "@/components/section";
import { EmptyState } from "@/components/empty-state";
import { testimonials } from "@/content/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Exhibitors, students, recipients and associates on the festival.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="In their words."
        lede="From exhibitors, students who showed on the Airwalks runway, honours recipients and institutional associates."
        meta={testimonials.length ? [{ label: "Entries", value: String(testimonials.length) }] : undefined}
      />

      {!testimonials.length ? (
        <EmptyState
          title="Testimonials to follow"
          note="The client document notes these will be provided later. Quotes attributed to named people are not invented as placeholders."
        />
      ) : null}

      <Section className={testimonials.length ? "!pt-0" : "hidden"}>
        <Container>
          <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
            {testimonials.map((testimonial, i) => (
              <Reveal key={`${testimonial.name}-${i}`} delay={(i % 3) * 80} className="mb-6 break-inside-avoid">
                <figure className="rounded-[var(--radius-card)] border border-hairline bg-paper-raised p-8">
                  <blockquote className="text-[1.0625rem] leading-relaxed">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-8 border-t border-hairline pt-5">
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
    </>
  );
}
