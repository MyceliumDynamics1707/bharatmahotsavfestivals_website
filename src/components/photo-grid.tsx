"use client";

import type { DrivePhoto } from "@/content/types";
import { driveFallback, driveSrcSet } from "@/lib/drive";
import { Lightbox, useLightbox } from "./lightbox";

/**
 * One album's photographs, served straight from Drive.
 *
 * A column flow rather than a row grid: the archive mixes portrait and
 * landscape freely, and a row grid would have to crop every frame to a shared
 * ratio — which on event photography means cutting people out of the picture.
 *
 * Plain <img> rather than next/image on purpose: next/image would fetch and
 * re-encode each frame on our server, and the point of this arrangement is that
 * nothing is copied off Drive. The srcset does the same job here.
 */
export function PhotoGrid({ photos, label }: { photos: DrivePhoto[]; label: string }) {
  const lb = useLightbox(photos.length);
  const active = lb.index === null ? null : photos[lb.index];

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4 [&>*]:mb-3 md:[&>*]:mb-4">
        {photos.map(([id, w, h], i) => (
          <button
            key={id}
            type="button"
            onClick={() => lb.open(i)}
            className="group block w-full break-inside-avoid overflow-hidden rounded-[var(--radius-card)] bg-hairline/60"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={driveFallback(id)}
              srcSet={driveSrcSet(id)}
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              width={w}
              height={h}
              alt={`${label} — photograph ${i + 1}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              decoding="async"
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      {active ? (
        <Lightbox
          eyebrow={label}
          caption={`Photograph ${(lb.index ?? 0) + 1} of ${photos.length}`}
          index={lb.index ?? 0}
          count={photos.length}
          onClose={lb.close}
          onStep={lb.step}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={active[0]}
            src={driveFallback(active[0])}
            srcSet={driveSrcSet(active[0])}
            sizes="100vw"
            referrerPolicy="no-referrer"
            width={active[1]}
            height={active[2]}
            alt={`${label} — photograph ${(lb.index ?? 0) + 1}`}
            className="h-auto max-h-full w-auto max-w-full rounded-[var(--radius-card)]"
          />
        </Lightbox>
      ) : null}
    </>
  );
}
