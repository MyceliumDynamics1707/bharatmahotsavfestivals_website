import type { Metadata } from "next";
import { Anek_Latin, Anek_Devanagari } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StoryblokBridge } from "@/components/storyblok-bridge";
import { Splash } from "@/components/splash";
import { site } from "@/content/site";
import "./globals.css";

/**
 * Anek carries the display voice in both scripts — one family, drawn for
 * Devanagari and Latin together, so the bilingual lockup stays metrically true.
 */
const anekLatin = Anek_Latin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-anek-latin",
  display: "swap",
});

const anekDevanagari = Anek_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500"],
  variable: "--font-anek-deva",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.lede,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anekLatin.variable} ${anekDevanagari.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      {/* Extensions such as Grammarly stamp attributes onto <body> before React
          hydrates, which React would otherwise report as a mismatch. */}
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <Splash />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <StoryblokBridge />
      </body>
    </html>
  );
}
