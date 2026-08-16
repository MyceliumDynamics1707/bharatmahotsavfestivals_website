import Image from "next/image";
import type { Media } from "@/content/types";

/**
 * Renders a real image when `media.src` is set, and a labelled placeholder
 * frame when it isn't — so every image slot in the wireframe announces the
 * aspect ratio and subject it expects.
 */
export function MediaFrame({
  media,
  ratio = "4 / 3",
  className = "",
  tone = "paper",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  media: Media;
  ratio?: string;
  className?: string;
  tone?: "paper" | "ink";
  sizes?: string;
  priority?: boolean;
}) {
  const isInk = tone === "ink";

  return (
    <div
      className={`relative aspect-[var(--frame-ratio)] overflow-hidden rounded-[var(--radius-card)] ${
        isInk ? "bg-white/[0.06] text-white/70" : "bg-hairline/60 text-secondary"
      } ${className}`}
      // Exposed as a variable so callers can override the ratio per breakpoint.
      style={{ "--frame-ratio": ratio } as React.CSSProperties}
    >
      {media.src ? (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div
          className="media-placeholder absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center"
          role="img"
          aria-label={media.alt}
        >
          <span className="mono-label opacity-70">{media.caption ?? "Image"}</span>
          <span className="max-w-[24ch] text-[13px] leading-snug opacity-55">{media.alt}</span>
        </div>
      )}
    </div>
  );
}
