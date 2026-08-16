"use client";

import { useState } from "react";
import Image from "next/image";
import type { PressVideo } from "@/content/types";

/**
 * Click-to-load embed. Nothing is requested from YouTube or Vimeo until the
 * viewer presses play, so the press page carries no third-party cost on load.
 * Swap `id` in src/content/press.ts for the real video id.
 */
export function VideoEmbed({ video }: { video: PressVideo }) {
  const [playing, setPlaying] = useState(false);

  const src =
    video.provider === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`
      : `https://player.vimeo.com/video/${video.id}?autoplay=1`;

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-[var(--radius-card)] bg-ink">
        {playing ? (
          <iframe
            src={src}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className={`group absolute inset-0 flex flex-col items-center justify-center gap-4 text-white/80 transition-colors hover:text-white ${
              video.poster?.src ? "" : "media-placeholder"
            }`}
          >
            {video.poster?.src ? (
              <>
                <Image
                  src={video.poster.src}
                  alt=""
                  aria-hidden
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {/* Keeps the play control readable over a bright still. */}
                <span className="absolute inset-0 bg-ink/35 transition-colors group-hover:bg-ink/25" />
              </>
            ) : null}

            <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-ink/40 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-white/80">
              <span className="ml-0.5 block h-0 w-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-current" />
            </span>
            <span className="mono-label relative">
              Play · {video.provider === "youtube" ? "YouTube" : "Vimeo"}
            </span>
            <span className="sr-only">{video.title}</span>
          </button>
        )}
      </div>

      <figcaption className="mt-4">
        <p className="font-medium">{video.title}</p>
        <p className="mono-label mt-1.5 text-secondary">
          {video.outlet} · {video.date}
        </p>
      </figcaption>
    </figure>
  );
}
