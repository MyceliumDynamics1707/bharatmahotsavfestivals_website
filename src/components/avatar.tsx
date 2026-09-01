import Image from "next/image";
import type { Media } from "@/content/types";
import { driveFallback, driveSrcSet } from "@/lib/drive";

const DRIVE = "drive:";

/**
 * Initials, taken from the first and last word of the name. Honorifics and
 * titles are dropped so "HH Nivritti Kumari Singh Mewar" reads NM, not HM,
 * and "Dr. Amit Dubey" reads AD.
 */
const SKIP = new Set(["hh", "dr", "dr.", "shri", "smt", "mr", "mr.", "ms", "ms.", "mrs", "prof", "prof."]);

function initials(name: string) {
  const words = name
    .replace(/[^\p{L}\s.&]/gu, " ")
    .split(/\s+/)
    .filter((w) => w && !SKIP.has(w.toLowerCase()));

  if (!words.length) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

/**
 * A small round portrait beside a name.
 *
 * Where no photograph has been supplied it falls back to the person's initials
 * rather than a broken frame or a stock silhouette — a monogram reads as a
 * deliberate choice, and it never implies the archive holds a picture it
 * doesn't. Most honourees are in that position today.
 */
export function Avatar({
  name,
  photo,
  size = 44,
  accent = "indigo",
}: {
  name: string;
  photo?: Media;
  size?: number;
  accent?: "indigo" | "marigold";
}) {
  const tint =
    accent === "marigold"
      ? "bg-marigold/15 text-marigold-deep"
      : "bg-indigo/10 text-indigo";

  const driveId = photo?.src?.startsWith(DRIVE) ? photo.src.slice(DRIVE.length) : null;

  /*
   * Lay the whole frame out oversized and slide it so the named square lands in
   * the circle. Scaling by 1/side makes that square exactly `size` across.
   */
  const crop = photo?.crop;
  const cropStyle: React.CSSProperties | undefined = crop
    ? {
        position: "absolute",
        width: size / crop.side,
        height: size / crop.side / crop.aspect,
        left: -crop.x * (size / crop.side),
        top: -crop.y * (size / crop.side / crop.aspect),
        maxWidth: "none",
      }
    : undefined;

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${
        photo?.src ? "bg-hairline/60" : tint
      }`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      {driveId ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={driveFallback(driveId)}
          srcSet={driveSrcSet(driveId)}
          sizes={`${Math.round(size * (crop ? 1 / crop.side : 1))}px`}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          decoding="async"
          style={cropStyle ?? { objectPosition: photo?.focus }}
          className={cropStyle ? "max-w-none" : "h-full w-full object-cover"}
        />
      ) : photo?.src ? (
        <Image
          src={photo.src}
          alt=""
          fill
          sizes={`${size}px`}
          style={{ objectPosition: photo.focus }}
          className="object-cover"
        />
      ) : (
        <span
          className="font-medium leading-none tracking-tight"
          style={{ fontSize: Math.round(size * 0.36) }}
        >
          {initials(name)}
        </span>
      )}
    </span>
  );
}
