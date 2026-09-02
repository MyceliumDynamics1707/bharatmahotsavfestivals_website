import Image from "next/image";
import { Container } from "./section";
import { driveFallback, driveSrcSet } from "@/lib/drive";
import { site } from "@/content/site";
import { heroSlides, HERO_SLIDE_SECONDS } from "@/content/hero";
import type { Edition } from "@/content/types";

/**
 * Full-bleed hero: the photographs cross-fade behind the wordmark with a slow
 * Ken Burns push, and a scrim holds the type legible over whatever is on screen.
 *
 * Deliberately a server component with no JavaScript — the whole effect is CSS,
 * so it cannot be stalled by the main thread and ships nothing to the client.
 */
const DRIVE = "drive:";

/**
 * One slide's picture. A `drive:` source is served straight from Google as a
 * plain <img>, the same arrangement the photo archive uses — next/image would
 * make our own server fetch and cache a copy.
 */
function Slide({ src, alt, lead }: { src: string; alt: string; lead: boolean }) {
  if (!src.startsWith(DRIVE)) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={lead}
        sizes="100vw"
        className="object-cover"
      />
    );
  }

  const id = src.slice(DRIVE.length);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={driveFallback(id)}
      srcSet={driveSrcSet(id)}
      sizes="100vw"
      alt={alt}
      loading={lead ? "eager" : "lazy"}
      fetchPriority={lead ? "high" : undefined}
      referrerPolicy="no-referrer"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

export function Hero({ latest }: { latest: Edition }) {
  const count = heroSlides.length;
  const cycle = count * HERO_SLIDE_SECONDS;

  // One slot per slide, with the cross-fade overlapping into the next slot so
  // there is never a frame where nothing is fully visible.
  const slot = 100 / count;
  const fade = Math.min(4, slot * 0.3);

  /*
   * Each slide holds full opacity until the *next* one has finished fading in
   * over the top of it, then drops out while hidden. Fading both at once would
   * composite 0.5 over 0.5 and let the backdrop show through, which reads as a
   * dark pulse at every transition.
   */
  const covered = (slot + fade).toFixed(3);

  const keyframes = `
@keyframes hero-slide {
  0% { opacity: 0; transform: scale(1.12); }
  ${fade.toFixed(3)}% { opacity: 1; }
  ${covered}% { opacity: 1; transform: scale(1); }
  ${(slot + fade + 0.01).toFixed(3)}% { opacity: 0; }
  100% { opacity: 0; transform: scale(1); }
}
@keyframes hero-base {
  0% { transform: scale(1.12); }
  ${covered}% { transform: scale(1); }
  60% { transform: scale(1); }
  100% { transform: scale(1.12); }
}
@keyframes hero-marker {
  0% { opacity: 0.25; }
  ${fade.toFixed(3)}% { opacity: 1; }
  ${slot.toFixed(3)}% { opacity: 1; }
  ${(slot + fade).toFixed(3)}% { opacity: 0.25; }
  100% { opacity: 0.25; }
}`;

  return (
    <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-ink text-white">
      <style dangerouslySetInnerHTML={{ __html: keyframes }} />

      {/*
        Slideshow. The first image is the permanently opaque floor of the stack
        rather than another fading layer: the others fade in on top of it and
        drop out once covered, so there is never a moment where the backdrop
        shows through — and when the last slide clears, the floor underneath is
        already the image the cycle restarts on.
      */}
      <div className="absolute inset-0 -z-20">
        <div
          className="hero-base absolute inset-0"
          style={{ "--hero-cycle": `${cycle}s` } as React.CSSProperties}
        >
          {/* The floor image is the LCP element on every visit. */}
          <Slide src={heroSlides[0].src!} alt={heroSlides[0].alt} lead />
        </div>

        {heroSlides.slice(1).map((slide, i) => (
          <div
            key={slide.src}
            className="hero-slide absolute inset-0"
            style={
              {
                "--hero-cycle": `${cycle}s`,
                "--hero-delay": `${(i + 1) * HERO_SLIDE_SECONDS}s`,
              } as React.CSSProperties
            }
          >
            <Slide src={slide.src!} alt="" lead={false} />
          </div>
        ))}
      </div>

      {/* Scrim. Two layers: a flat wash so bright frames never blow out the
          type, and a bottom-weighted gradient under the wordmark itself. */}
      <div className="absolute inset-0 -z-10 bg-ink/25" aria-hidden />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/85 via-ink/45 via-45% to-ink/20"
        aria-hidden
      />

      <Container className="relative pb-14 pt-36 md:pb-20 md:pt-44">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="mono-label rounded-full border border-white/30 px-3 py-1.5 text-white/80">
            {latest.series}
          </span>
          <span className="mono-label text-white/70">
            {latest.city} · {latest.dates}
          </span>
        </div>

        <h1 className="display mt-7 text-[clamp(3rem,11vw,9rem)]">
          Bharat
          <br />
          Mahotsav
        </h1>

        {/* The Devanagari sits as a real subtitle rather than a ghost layer —
            legible over photography, where a watermark would be lost. */}
        <p className="deva mt-4 text-[clamp(1.1rem,2.6vw,1.9rem)] text-white/70">{site.nameDeva}</p>

        <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="text-[1.0625rem] leading-relaxed text-white/90 md:col-span-6 lg:col-span-5">
            {site.lede}
          </p>

          <div className="flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end lg:col-span-7">
            <a
              href="#editions"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-white/85"
            >
              See the editions
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
            >
              What happens inside
            </a>
          </div>
        </div>

        {/* Slide markers — they track the same timing as the images. */}
        <div className="mt-12 flex items-center gap-6">
          <ul className="flex items-center gap-2" aria-hidden>
            {heroSlides.map((slide, i) => (
              <li
                key={slide.src}
                className="hero-marker h-px w-8 bg-white"
                style={
                  {
                    "--hero-cycle": `${cycle}s`,
                    "--hero-delay": `${i * HERO_SLIDE_SECONDS}s`,
                  } as React.CSSProperties
                }
              />
            ))}
          </ul>
          <span className="mono-label text-white/50">Scroll</span>
        </div>
      </Container>
    </section>
  );
}
