import type { PatronSection } from "./types";

/**
 * Global Council of Governing Patrons.
 * Add `photo: { src: "/images/patrons/<file>", alt: "<name>" }` to any patron
 * once their portrait is available; <MediaFrame /> renders a labelled
 * placeholder until then.
 */
export const patronSections: PatronSection[] = [
  {
    slug: "business-investments",
    title: "Business & Investments",
    members: [
      { name: "Vijay Goel" },
      { name: "Sameer Modi" },
      { name: "Pruthvi Raj Reddy" },
      { name: "Rima Sengupta" },
      { name: "Manish Sharma" },
      { name: "Vijay Mehta" },
      { name: "Anuradha Goel" },
      { name: "Vijay Kedia" },
      { name: "Vikram Shankar" },
    ],
  },
  {
    slug: "art-culture-heritage",
    title: "Art, Culture & Heritage",
    members: [
      { name: "Lakshyraj Singh" },
      { name: "Shovna Narain" },
      { name: "Sandhya Purecha" },
      { name: "Padmshree Mahaveer Guddu" },
    ],
  },
  {
    slug: "fashion-lifestyle",
    title: "Fashion & Lifestyle",
    members: [
      { name: "Rina Dhaka" },
      { name: "Maharani Nivritti Singh" },
      { name: "Sandeep Soparkar" },
    ],
  },
  {
    slug: "education-research",
    title: "Education & Research",
    members: [{ name: "Geeta Karunakaran" }],
  },
  {
    slug: "media-entertainment",
    title: "Media & Entertainment",
    members: [
      { name: "Nivedita Basu" },
      { name: "T J Myre" },
      { name: "Dusty Lane" },
      { name: "Manndakini Bora" },
    ],
  },
  {
    slug: "international-relation-diplomacy",
    title: "International Relation & Diplomacy",
    members: [
      { name: "Baroness Sandeep K. Verma" },
      { name: "Dr. Waeil Awwad" },
      { name: "Ramesh Arora" },
      { name: "Dnyaneshwar Mulay" },
      { name: "Mahendrasinh Jadeja" },
      { name: "Puran L. Jeswani" },
      { name: "Saurabh Gupta" },
      { name: "Myles Stacy" },
      { name: "Dame Munni Irone" },
    ],
  },
  {
    slug: "technology-innovation",
    title: "Technology & Innovation",
    members: [{ name: "Amit Dubey" }],
  },
  {
    slug: "healthcare-life-sciences",
    title: "Healthcare & Life Sciences",
    members: [{ name: "Dr. Gyanendra Kumar" }],
  },
  {
    slug: "spirituality-wellness",
    title: "Spirituality & Wellness",
    members: [
      { name: "Dr. Sathya Sindhuja" },
      { name: "Jyotish Booshan Satish Kumar Parthasarthy" },
    ],
  },
  {
    slug: "law-justice",
    title: "Law & Justice",
    members: [],
  },
  {
    slug: "social",
    title: "Social",
    members: [{ name: "Rajkumari Ratna Singh" }],
  },
];
