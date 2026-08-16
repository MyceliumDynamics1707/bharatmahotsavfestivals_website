import { Container, Section } from "./section";
import { Reveal } from "./reveal";

/**
 * Shown where a section exists in the brief but its content has not been
 * supplied. Better than placeholder rows, which on a live site read as real.
 */
export function EmptyState({ title, note }: { title: string; note: string }) {
  return (
    <Section className="!pt-0">
      <Container>
        <Reveal>
          <div className="rounded-[var(--radius-panel)] border border-dashed border-hairline-strong px-8 py-16 text-center md:py-24">
            <p className="display text-[clamp(1.4rem,3vw,2rem)] text-secondary">{title}</p>
            <p className="mx-auto mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted">
              {note}
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
