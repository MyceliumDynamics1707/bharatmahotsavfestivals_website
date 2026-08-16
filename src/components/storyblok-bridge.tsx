"use client";

import Script from "next/script";
import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";

/**
 * Loads Storyblok's bridge only inside the visual editor, which always appends
 * `_storyblok` to the iframe URL. Detecting it here rather than through
 * draftMode() in the layout keeps every public route statically rendered, and
 * means normal visitors never download the script.
 */
export function StoryblokBridge() {
  const router = useRouter();

  const inEditor = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).has("_storyblok"),
    () => false,
  );

  if (!inEditor) return null;

  return (
    <Script
      src="https://app.storyblok.com/f/storyblok-v2-latest.js"
      strategy="afterInteractive"
      onLoad={() => {
        if (!window.StoryblokBridge) return;
        const bridge = new window.StoryblokBridge();
        // `input` fires on each keystroke; refresh re-runs the server render so
        // the mapped content updates without a full page reload.
        bridge.on(["input", "published", "change"], () => router.refresh());
      }}
    />
  );
}
