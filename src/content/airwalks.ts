import type { Participant } from "./types";

export const airwalksIntro = {
  title: "Airwalks",
  quote: "Airwalks isn't just a runway — it's a launchpad.",
  blurb:
    "Airwalks is where fashion finds its next big name. A dynamic runway platform built to spotlight designers, students and entrepreneurs at every stage of their journey — whether you're just starting out or already an established voice, Airwalks gives you the stage to showcase your craft, build your brand and connect with a truly global audience.",
  mission:
    "Our mission is simple: make world-class runway experiences accessible to everyone. By blending cutting-edge technology with genuinely inclusive opportunities, we turn bold ideas into real impact — one show at a time.",
};

/**
 * Designers, in the order supplied by the client.
 *
 * Based on the roster in WEBSITE CONTENT 2.0.docx, with four names since
 * withdrawn at the client's request: Trisha Chaudhary, Nikita Yadav, Ritu
 * Gandhi and Shalini Chauhan.
 *
 * The brief describes Airwalks as open to designers, students and
 * entrepreneurs, but only the designer roster has been supplied. The student
 * track renders only once names exist, so nothing shows as an empty section.
 */
export const participants: Participant[] = [
  { name: "Rina Dhaka",
    photo: { src: "/images/designer-rina-dhaka.webp", alt: "Rina Dhaka" }, label: "Rina Dhaka", role: "International Fashion Designer", track: "designer" },
  {
    name: "HH Nivritti Kumari Singh Mewar",
    photo: {
      src: "drive:1PL1VWF8pFGKfq1hojjpqlJymIhwv6fHy",
      alt: "HH Nivritti Kumari Singh Mewar",
      // Taller than the 4:5 frame, so the crop is pulled up to her face.
      focus: "50% 18%",
    },
    label: "Vottary",
    role: "Fashion Designer",
    track: "designer",
  },
  { name: "Smita Shrivastav",
    photo: { src: "/images/team-smita-shrivastav.webp", alt: "Smita Shrivastav" }, label: "Smitha Banaras", role: "Fashion Designer", track: "designer" },
  {
    name: "Tanisi Bhatt",
    photo: { src: "drive:1KWG6JxaKpTV20Rh2Ru_IVk7ZZ9hp31bo", alt: "Tanisi Bhatt" },
    label: "Surkh Amour",
    role: "Fashion Designer",
    track: "designer",
  },
  {
    name: "Urmil Jeswani",
    photo: { src: "drive:1WPZ8g1VrM9WSO-RSoP7pMl1iCJ7nuIp6", alt: "Urmil Jeswani" },
    label: "Moru Japan",
    role: "Fashion Designer",
    track: "designer",
  },
  { name: "Lucilia Fernandez", label: "Lucilia Couture", role: "Fashion Designer", track: "designer" },
  { name: "Arun & John",
    photo: { src: "/images/designer-mehraab-couture.webp", alt: "Mehraab Couture on the runway" }, label: "Mehraab Couture", role: "Fashion Designers", track: "designer" },
  { name: "Angela Parkinson",
    photo: { src: "/images/designer-angela-parkinson.webp", alt: "Angela Parkinson" }, label: "Lingerouche", role: "Fashion Designer", track: "designer" },
  {
    name: "Victoria Amerson",
    photo: { src: "/images/designer-victoria-amerson.webp", alt: "Victoria Amerson" },
    label: "Victoria A Designs",
    role: "Fashion Designer",
    track: "designer",
  },
  { name: "Rehana Ansari",
    photo: { src: "/images/designer-rehana-ansari.webp", alt: "Rehana Ansari" }, role: "Fashion Designer", track: "designer" },
];

export const designers = participants.filter((p) => p.track === "designer");
export const students = participants.filter((p) => p.track === "student");
