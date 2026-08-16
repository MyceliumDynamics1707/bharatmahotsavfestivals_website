import Link from "next/link";
import { Container } from "./section";
import { footerNav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <Container className="py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display text-[2rem]">{site.name}</p>
            <p className="deva mt-1 text-lg text-white/50">{site.nameDeva}</p>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-white/55">
              {site.tagline}
            </p>

            <a
              href={`mailto:${site.email}`}
              className="display mt-8 inline-block text-[clamp(1.3rem,3vw,1.9rem)] text-white underline decoration-white/25 underline-offset-[6px] transition-colors hover:decoration-white"
            >
              {site.email}
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 md:col-span-7">
            {footerNav.map((group) => (
              <div key={group.heading}>
                <p className="mono-label text-white/40">{group.heading}</p>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[0.9375rem] text-white/65 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ink-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-label text-white/35">
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="mono-label text-white/35">{site.address}</p>
        </div>
      </Container>
    </footer>
  );
}
