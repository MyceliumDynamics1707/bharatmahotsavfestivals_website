"use client";

import Image from "next/image";
import type { PressGroup } from "@/content/types";
import { Lightbox, useLightbox } from "./lightbox";

/**
 * The press scrapbook: every cutting from the document, grouped under the
 * heading it was filed beneath, opening full size in a lightbox.
 *
 * The cuttings run from a 4:1 banner strip to a 1:4 single column, so the grid
 * is a CSS column flow rather than a row grid — a row grid would have to crop
 * to a shared ratio, and cropping a newspaper cutting cuts off the story.
 */
export function PressClippings({ groups }: { groups: PressGroup[] }) {
  // One flat list, in document order, so the lightbox reads straight through.
  const all = groups.flatMap((group) =>
    group.clippings.map((clipping) => ({ clipping, group })),
  );

  const lb = useLightbox(all.length);
  const active = lb.index === null ? null : all[lb.index];

  return (
    <>
      {groups.map((group) => {
        const first = all.findIndex((entry) => entry.group.slug === group.slug);

        return (
          <section key={group.slug} id={`press-${group.slug}`} className="scroll-mt-24 pt-16 first:pt-0">
            <div className="mb-8 flex flex-col gap-3 border-t border-hairline pt-7 md:flex-row md:items-baseline md:justify-between">
              <div>
                <h3 className="display text-[clamp(1.5rem,3vw,2.1rem)]">{group.title}</h3>
                {group.place || group.dates ? (
                  <p className="mono-label mt-3 text-secondary">
                    {[group.place, group.dates].filter(Boolean).join(" · ")}
                  </p>
                ) : null}
              </div>

              <p className="mono-label shrink-0 text-muted">
                {group.clippings.length} {group.clippings.length === 1 ? "cutting" : "cuttings"}
              </p>
            </div>

            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
              {group.clippings.map((clipping, i) => (
                <button
                  key={clipping.src}
                  type="button"
                  onClick={() => lb.open(first + i)}
                  className="group block w-full break-inside-avoid overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-white text-left transition-colors hover:border-hairline-strong"
                >
                  <Image
                    src={clipping.src}
                    alt={clipping.alt}
                    width={clipping.width}
                    height={clipping.height}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                  {clipping.outlet ? (
                    <span className="mono-label block border-t border-hairline px-3.5 py-2.5 text-secondary">
                      {clipping.outlet}
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          </section>
        );
      })}

      {active ? (
        <Lightbox
          eyebrow={
            active.group.title + (active.clipping.outlet ? ` · ${active.clipping.outlet}` : "")
          }
          caption={active.clipping.alt}
          index={lb.index ?? 0}
          count={all.length}
          onClose={lb.close}
          onStep={lb.step}
        >
          {/* Both maxima with auto sizing, so the box tracks the cutting's own
              shape — a wide banner gets no white bars above and below. */}
          <Image
            key={active.clipping.src}
            src={active.clipping.src}
            alt={active.clipping.alt}
            width={active.clipping.width}
            height={active.clipping.height}
            sizes="100vw"
            priority
            className="h-auto max-h-full w-auto max-w-full rounded-[var(--radius-card)] bg-white"
          />
        </Lightbox>
      ) : null}
    </>
  );
}
