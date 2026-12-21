import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "./reveal";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[1240px] px-6 md:px-10 ${className}`}>{children}</div>;
}

export function Section({
  id,
  children,
  className = "",
  tone = "paper",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "paper" | "ink";
}) {
  return (
    <section
      id={id}
      className={`${tone === "ink" ? "bg-ink text-white" : ""} py-20 md:py-32 ${className}`}
    >
      {children}
    </section>
  );
}

export function Eyebrow({
  children,
  tone = "paper",
  accent = "indigo",
}: {
  children: ReactNode;
  tone?: "paper" | "ink";
  accent?: "indigo" | "marigold";
}) {
  const dot = accent === "marigold" ? "bg-marigold" : "bg-indigo";
  return (
    <p
      className={`mono-label flex items-center gap-2.5 ${
        tone === "ink" ? "text-white/55" : "text-secondary"
      }`}
    >
      <span className={`inline-block h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  action,
  tone = "paper",
  accent = "indigo",
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  action?: { label: string; href: string };
  tone?: "paper" | "ink";
  accent?: "indigo" | "marigold";
}) {
  return (
    <div className="mb-12 flex flex-col gap-8 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Reveal>
          <Eyebrow tone={tone} accent={accent}>
            {eyebrow}
          </Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="display mt-5 text-[clamp(2.1rem,5.2vw,3.6rem)]">{title}</h2>
        </Reveal>
        {lede ? (
          <Reveal delay={120}>
            <p
              className={`mt-5 max-w-xl text-[1.0625rem] leading-relaxed ${
                tone === "ink" ? "text-white/65" : "text-secondary"
              }`}
            >
              {lede}
            </p>
          </Reveal>
        ) : null}
      </div>

      {action ? (
        <Reveal delay={160} className="shrink-0">
          <ArrowLink href={action.href} tone={tone}>
            {action.label}
          </ArrowLink>
        </Reveal>
      ) : null}
    </div>
  );
}

export function ArrowLink({
  href,
  children,
  tone = "paper",
  external = false,
}: {
  href: string;
  children: ReactNode;
  tone?: "paper" | "ink";
  external?: boolean;
}) {
  const className = `group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
    tone === "ink"
      ? "border-white/20 text-white hover:border-white/50 hover:bg-white/5"
      : "border-hairline-strong text-ink hover:border-ink hover:bg-ink hover:text-white"
  }`;
  const arrow = (
    <span className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
      {external ? "↗" : "→"}
    </span>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={className}>
        {children}
        {arrow}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
      {arrow}
    </Link>
  );
}

export function Button({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
}) {
  const styles =
    variant === "solid"
      ? "bg-ink text-white hover:bg-indigo"
      : "border border-hairline-strong text-ink hover:border-ink";
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors ${styles}`}
    >
      {children}
    </Link>
  );
}
