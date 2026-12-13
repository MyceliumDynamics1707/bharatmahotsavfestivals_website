"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // The home hero is full-bleed photography, so until the header picks up its
  // paper backdrop its contents have to invert to stay legible.
  const overHero = isHome && !scrolled && !open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/*
        Over the hero the bar has no surface of its own, and the logo is a
        transparent PNG whose "BHARAT" is drawn in dark letterforms. Rather than
        box the mark in a plate, the whole top edge gets a soft scrim: it reads
        as depth in the photograph, not as a container, and it lifts the white
        nav links at the same time.
      */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/45 via-ink/20 to-transparent transition-opacity duration-500 md:h-36 ${
          overHero ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`relative transition-colors duration-300 ${
          scrolled || open
            ? "border-b border-hairline bg-paper/85 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-6 px-6 md:h-20 md:px-10">
          {/* The lockup carries its own wordmark, so no text sits beside it. */}
          <Link href="/" className="flex items-center">
            {/*
              "BHARAT" is drawn in dark letterforms, so over photography it
              needs separation from behind, not a surface underneath: a tight
              white halo traces the glyphs and leaves the artwork untouched. A
              dark shadow would do nothing here — the letters are dark already.
            */}
            <Image
              src="/images/bm-logo.png"
              alt={site.name}
              width={500}
              height={186}
              priority
              className={`h-8 w-auto transition-[filter] duration-500 md:h-11 ${
                overHero
                  ? "[filter:drop-shadow(0_0_1px_rgba(255,255,255,0.95))_drop-shadow(0_0_6px_rgba(255,255,255,0.55))]"
                  : ""
              }`}
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={isHome ? item.anchor : item.href}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-[0.875rem] transition-colors xl:px-3.5 ${
                  overHero
                    ? "text-white/80 hover:bg-white/10 hover:text-white"
                    : "text-secondary hover:bg-ink/[0.05] hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/#contact"
              className={`hidden whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors sm:inline-flex ${
                overHero
                  ? "bg-white text-ink hover:bg-white/85"
                  : "bg-ink text-white hover:bg-indigo"
              }`}
            >
              Get in touch
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
                overHero ? "border-white/40" : "border-hairline-strong"
              }`}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 h-px w-4 transition-transform duration-300 ${
                    overHero ? "bg-white" : "bg-ink"
                  } ${open ? "top-1.5 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 h-px w-4 transition-transform duration-300 ${
                    overHero ? "bg-white" : "bg-ink"
                  } ${open ? "top-1.5 -rotate-45" : "top-3"}`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="h-[calc(100svh-4rem)] overflow-y-auto border-b border-hairline bg-paper px-6 pb-10 pt-4 lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="display border-b border-hairline py-5 text-[2rem] text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white"
          >
            Get in touch
          </Link>
        </div>
      ) : null}
    </header>
  );
}
