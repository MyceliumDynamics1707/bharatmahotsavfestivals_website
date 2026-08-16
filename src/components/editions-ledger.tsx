"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Edition } from "@/content/types";

/**
 * The ledger: rows of editions on the right, and a sticky panel on the left
 * that resolves to whichever edition is currently crossing the reading line.
 * The festival travels — this is the device that says so.
 */
export function EditionsLedger({ editions }: { editions: Edition[] }) {
  const [active, setActive] = useState(0);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry nearest the reading line rather than the first hit,
        // so fast scrolls don't leave the panel on a stale edition.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (visible) {
          const index = rowRefs.current.indexOf(visible.target as HTMLLIElement);
          if (index !== -1) setActive(index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    const nodes = rowRefs.current.filter(Boolean) as HTMLLIElement[];
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
    // Re-observes when the CMS returns a different number of editions.
  }, [editions.length]);

  const current = editions[active] ?? editions[0];
  if (!current) return null;

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-12">
      {/* Sticky resolver */}
      <div className="md:col-span-5 lg:col-span-4">
        <div className="md:sticky md:top-28">
          <p className="mono-label text-white/45">{current.series || current.dates}</p>

          <p
            key={current.slug}
            className="display mt-4 text-[clamp(4rem,13vw,8rem)] tabular-nums text-white"
          >
            {current.year}
          </p>

          <p className="display mt-2 text-[1.6rem] text-white/85">
            {current.city || current.country}
          </p>
          <p className="mt-1 text-sm text-white/45">{current.city ? current.country : ""}</p>

          <ul
            className={`mt-8 space-y-3 border-t border-ink-line pt-6 ${
              current.locations.length ? "hidden md:block" : "hidden"
            }`}
          >
            {current.locations.map((location) => (
              <li key={location.venue} className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-white/80">{location.venue}</span>
                <span className="mono-label shrink-0 text-white/35">{location.dates}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Rows */}
      <ol className="md:col-span-7 lg:col-span-8">
        {editions.map((edition, index) => (
          <li
            key={edition.slug}
            ref={(node) => {
              rowRefs.current[index] = node;
            }}
            data-active={index === active}
            className="group border-t border-ink-line last:border-b"
          >
            <Link href={`/editions/${edition.slug}`} className="block py-7 md:py-9">
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <span className="mono-label text-white/35">
                    {edition.year} · {edition.city || edition.country}
                  </span>
                  <h3 className="display mt-2.5 text-[clamp(1.5rem,3.4vw,2.3rem)] text-white/55 transition-colors duration-300 group-hover:text-white group-data-[active=true]:text-white">
                    {edition.title}
                  </h3>
                  {edition.blurb || edition.series ? (
                    <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-white/45">
                      {edition.blurb || edition.series}
                    </p>
                  ) : null}
                </div>

                <span
                  className="mt-1 shrink-0 text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
                  aria-hidden
                >
                  →
                </span>
              </div>

              <dl className={`flex flex-wrap gap-x-8 gap-y-2 ${edition.stats.length ? "mt-5" : ""}`}>
                {edition.stats.map((stat) => (
                  <div key={stat.label} className="flex items-baseline gap-2">
                    <dt className="mono-label text-white/35">{stat.label}</dt>
                    <dd className="text-sm tabular-nums text-white/70">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
