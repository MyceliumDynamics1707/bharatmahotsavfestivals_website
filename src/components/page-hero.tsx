import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLink, Container, Eyebrow } from "./section";
import { Reveal } from "./reveal";

/** Shared masthead for every route below the home page. */
export function PageHero({
  eyebrow,
  title,
  lede,
  meta,
  accent = "indigo",
  breadcrumb,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  meta?: { label: string; value: string }[];
  accent?: "indigo" | "marigold";
  breadcrumb?: { label: string; href: string };
  action?: { label: string; href: string; external?: boolean };
}) {
  return (
    <section className="pb-14 pt-32 md:pb-20 md:pt-44">
      <Container>
        {breadcrumb ? (
          <Reveal>
            <Link
              href={breadcrumb.href}
              className="mono-label mb-8 inline-flex items-center gap-2 text-secondary transition-colors hover:text-ink"
            >
              <span aria-hidden>←</span>
              {breadcrumb.label}
            </Link>
          </Reveal>
        ) : null}

        <Reveal>
          <Eyebrow accent={accent}>{eyebrow}</Eyebrow>
        </Reveal>

        <Reveal delay={60}>
          <h1 className="display mt-5 max-w-4xl text-[clamp(2.6rem,8vw,6rem)]">{title}</h1>
        </Reveal>

        {lede ? (
          <Reveal delay={120}>
            <p className="mt-7 max-w-2xl text-[1.0625rem] leading-relaxed text-secondary">{lede}</p>
          </Reveal>
        ) : null}

        {action ? (
          <Reveal delay={150}>
            <div className="mt-8">
              <ArrowLink href={action.href} external={action.external}>
                {action.label}
              </ArrowLink>
            </div>
          </Reveal>
        ) : null}

        {meta?.length ? (
          <Reveal delay={180}>
            <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-hairline pt-8">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="mono-label text-muted">{item.label}</dt>
                  <dd className="mt-2 text-lg tabular-nums">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
