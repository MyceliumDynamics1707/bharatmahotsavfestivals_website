"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";

/**
 * Open/close/step state for a full-screen viewer, plus the keyboard and
 * scroll-lock behaviour that every such viewer needs. Shared by the press
 * cuttings and the photo albums so the two behave identically.
 */
export function useLightbox(count: number) {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? null : (i + delta + count) % count)),
    [count],
  );

  useEffect(() => {
    if (index === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowRight") step(1);
      else if (event.key === "ArrowLeft") step(-1);
    };

    window.addEventListener("keydown", onKey);
    // Hold the page still behind the overlay.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [index, close, step]);

  return { index, open: setIndex, close, step };
}

/**
 * The overlay itself. Opaque rather than a scrim — a scrim leaves the page
 * ghosting through, which makes dense newsprint markedly harder to read.
 */
export function Lightbox({
  eyebrow,
  caption,
  index,
  count,
  onClose,
  onStep,
  children,
}: {
  eyebrow: string;
  caption: string;
  index: number;
  count: number;
  onClose: () => void;
  onStep: (delta: number) => void;
  children: ReactNode;
}) {
  const stop = (event: React.MouseEvent) => event.stopPropagation();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption}
      className="fixed inset-0 z-50 flex flex-col bg-ink"
      onClick={onClose}
    >
      <div className="flex shrink-0 items-start justify-between gap-6 px-5 py-4 text-white md:px-8">
        <div className="min-w-0">
          <p className="mono-label text-white/50">{eyebrow}</p>
          <p className="mt-2 truncate text-sm text-white/80">{caption}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mono-label shrink-0 rounded-full border border-white/25 px-4 py-2 text-white/80 transition-colors hover:border-white/60 hover:text-white"
        >
          Close
        </button>
      </div>

      {/* Stops a click on the artwork itself from dismissing the overlay. */}
      <div
        className="flex min-h-0 flex-1 items-center justify-center px-4 pb-4 md:px-8 md:pb-8"
        onClick={stop}
      >
        {children}
      </div>

      <div className="flex shrink-0 items-center justify-center gap-3 pb-6 text-white" onClick={stop}>
        <button
          type="button"
          onClick={() => onStep(-1)}
          aria-label="Previous"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-white/60"
        >
          ←
        </button>
        <span className="mono-label w-24 text-center text-white/50">
          {index + 1} / {count}
        </span>
        <button
          type="button"
          onClick={() => onStep(1)}
          aria-label="Next"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-white/60"
        >
          →
        </button>
      </div>
    </div>
  );
}
