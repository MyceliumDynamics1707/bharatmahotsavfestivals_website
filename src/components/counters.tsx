"use client";

import { useEffect, useRef, useState } from "react";
import { counters } from "@/content/counters";

/** Milliseconds between each digit column settling, left to right. */
const DIGIT_STAGGER = 110;

export function Counters() {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
      {counters.map((counter, i) => (
        <Stat key={counter.label} counter={counter} start={start} index={i} />
      ))}
    </div>
  );
}

function Stat({
  counter,
  start,
  index,
}: {
  counter: (typeof counters)[number];
  start: boolean;
  index: number;
}) {
  return (
    <div>
      <p className="display text-[clamp(2.6rem,6.5vw,4.2rem)]">
        <span className="js-count">
          <Odometer value={counter.value} start={start} groupDelay={index * 90} />
          {counter.suffix ? <span className="text-indigo">{counter.suffix}</span> : null}
        </span>
        <noscript>
          {counter.value.toLocaleString("en-IN")}
          {counter.suffix}
        </noscript>
      </p>
      <p className="mt-3 text-[0.9375rem] font-medium">{counter.label}</p>
      <p className="mt-1 text-sm text-secondary">{counter.note}</p>
    </div>
  );
}

/**
 * Digit-roll counter.
 *
 * Each digit is a column of 0–9 twice over, translated so the target digit
 * lands in a one-line window. Rolling a full decade means the motion is just
 * as legible for "6" as for "1,455" — a numeric count-up only reads as movement
 * when the figure is large enough to pass through many values.
 *
 * The transform is the only animated property, so it stays on the compositor.
 */
function Odometer({
  value,
  start,
  groupDelay,
}: {
  value: number;
  start: boolean;
  groupDelay: number;
}) {
  const text = value.toLocaleString("en-IN");

  return (
    <span className="inline-flex tabular-nums" aria-label={text}>
      {text.split("").map((char, i) => {
        // Separators sit outside the rolling columns.
        if (!/\d/.test(char)) {
          return (
            <span key={i} aria-hidden>
              {char}
            </span>
          );
        }

        const digit = Number(char);

        return (
          <span key={i} aria-hidden className="relative inline-block h-[1em] overflow-hidden">
            <span
              className="odometer-strip block"
              style={{
                // Rest at 0 (showing the first "0"), settle a full decade down
                // onto the target digit in the second run of 0–9.
                transform: start ? `translateY(-${10 + digit}em)` : "translateY(0)",
                transitionDelay: `${groupDelay + i * DIGIT_STAGGER}ms`,
              }}
            >
              {Array.from({ length: 20 }, (_, n) => (
                <span key={n} className="block h-[1em] leading-[1em]">
                  {n % 10}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
