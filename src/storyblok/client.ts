import { storyblokInit, apiPlugin, getStoryblokApi } from "@storyblok/react/rsc";

/**
 * Preview token reads drafts as well as published content; it is only ever used
 * server-side, so it must NOT be prefixed with NEXT_PUBLIC_.
 */
const token = process.env.STORYBLOK_TOKEN;

/** Spaces live in one region; EU is the default when a space is created. */
const region = (process.env.STORYBLOK_REGION ?? "eu") as "eu" | "us" | "ap" | "ca" | "cn";

/**
 * With no token configured the site falls back to the placeholder content in
 * src/content, so the branch runs unchanged until a space is connected.
 */
export const storyblokEnabled = Boolean(token);

if (storyblokEnabled) {
  storyblokInit({
    accessToken: token,
    use: [apiPlugin],
    apiOptions: { region },
  });
}

export { getStoryblokApi };
