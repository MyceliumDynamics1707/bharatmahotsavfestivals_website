export const site = {
  name: "Bharat Mahotsav",
  nameDeva: "भारत महोत्सव",
  festivalLine: "A Festival of One India",
  tagline: "One India. One Vision. One Future.",
  lede:
    "A landmark celebration of UK–India partnership — business, culture and heritage, brought together under one roof.",
  about:
    "Bharat Mahotsav is a global platform that brings India to the world, and the world closer to India. Rooted in the spirit of One India, it celebrates the diversity and strength of the nation across business, heritage, art, culture, fashion and innovation.",
  email: "cr@bharatmahotsav.net",
  address: "London, United Kingdom",
};

/** TODO: live URLs to be supplied — the documents only say "attach hyperlinks". */
export const socials = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Facebook", href: "#" },
];

/** Top-level nav. Home is a long scroll; each item below has its own route too. */
export const nav = [
  { label: "About", href: "/about", anchor: "#about" },
  { label: "Editions", href: "/editions", anchor: "#editions" },
  { label: "Airwalks", href: "/airwalks", anchor: "#airwalks" },
  { label: "Awards", href: "/awards", anchor: "#awards" },
  // No home-page section for this one, so the home nav navigates rather than scrolls.
  { label: "Guests", href: "/guests", anchor: "/guests" },
  { label: "Gallery", href: "/gallery", anchor: "#gallery" },
  { label: "Press", href: "/press", anchor: "#press" },
  { label: "Patrons", href: "/patrons", anchor: "/patrons" },
  { label: "Team", href: "/team", anchor: "#team" },
];

export const footerNav = [
  {
    heading: "Festival",
    links: [
      { label: "About", href: "/about" },
      { label: "Editions", href: "/editions" },
      { label: "Airwalks", href: "/airwalks" },
      { label: "Bharat Gaurav Sanman", href: "/awards" },
      { label: "Honorary Guests", href: "/guests" },
    ],
  },
  {
    heading: "Archive",
    links: [
      { label: "Gallery", href: "/gallery" },
      { label: "Press", href: "/press" },
      { label: "Testimonials", href: "/testimonials" },
    ],
  },
  {
    heading: "Organisation",
    links: [
      { label: "Team", href: "/team" },
      { label: "Patrons", href: "/patrons" },
      { label: "Associates", href: "/associates" },
      { label: "CSR — Confluence", href: "/csr" },
    ],
  },
];
