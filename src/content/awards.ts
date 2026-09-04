import type { Recipient } from "./types";

export const awardsIntro = {
  title: "Bharat Gaurav Sanman",
  quote:
    "Recognizing individuals of substance whose excellence has made a positive impact on society.",
  blurb:
    "The Bharat Gaurav Sanman honours changemakers of distinction — voices whose contribution to society, culture and enterprise has left an indelible mark. Recipients are presented before a gathering of global elites, and networked amongst peers of equal standing, in a felicitation befitting their achievements.",
};

/**
 * Portraits, where the Drive archive names one.
 *
 * Each of these is an award-presentation photograph with several people in
 * frame, not a studio portrait — so every one carries a `focus` that pins the
 * crop to the honouree rather than to whoever stood in the middle. The person
 * was identified from the citation held in the picture, which names them.
 *
 * The remaining eleven honourees have no photograph in either Drive folder;
 * 5,763 frames were read for their names and none appears. They show a
 * monogram until portraits are supplied.
 */
const portrait = (
  id: string,
  name: string,
  crop: { x: number; y: number; side: number; aspect: number },
) => ({
  src: `drive:${id}`,
  alt: `${name} receiving the Bharat Gaurav Sanman`,
  crop,
});

/**
 * Portraits supplied separately, one file per person.
 *
 * Each carries a `crop` because none is framed as a headshot — several are
 * stage or panel photographs. The boxes were placed by face detection and then
 * checked by eye, so the circle lands on the person the file is named for.
 */
const headshot = (
  id: string,
  name: string,
  crop: { x: number; y: number; side: number; aspect: number },
) => ({ src: `drive:${id}`, alt: name, crop });

/**
 * Honours roll, in the order supplied by the client.
 *
 * Designations come from WEBSITE CONTENT 2.0.docx. Four names — Dr. Amit Dubey,
 * Manndakini Bora, Mukul Gupta and Vijay Mehta — were added after that document
 * and have no designation on record yet, so their line is left blank rather
 * than filled with a guess. Neither the edition nor the year of any honour is
 * recorded.
 */
export const recipients: Recipient[] = [
  {
    name: "Dhyaneshwar Mulay",
    title: "Author & Former High Commissioner of India to Maldives",
    photo: headshot("1wWTRIf2K5m4USuMycDNY-MpIZ_4G8qcY", "Dhyaneshwar Mulay", {
      x: 0.2217, y: 0.0, side: 0.7783, aspect: 0.78,
    }),
  },
  {
    name: "Amruta Fadnavis",
    title: "Indian Banker, Professional Playback Singer & Social Activist",
    // Cropped from a presentation photograph on the festival's own site; the
    // file in /public is already square, so no crop box is needed here.
    photo: { src: "/images/honouree-amruta-fadnavis.webp", alt: "Amruta Fadnavis" },
  },
  {
    name: "Kalli Purie",
    title: "Vice Chairperson & Executive Editor in Chief, India Today Group",
    photo: portrait("1g8G6-mZ-47prBUh7tLl88DMiZkqdtM8A", "Kalli Purie", {
      x: 0.452, y: 0.212, side: 0.115, aspect: 1.333,
    }),
  },
  {
    // Also an honorary guest; the same square portrait serves both lists.
    name: "Dr. Khushwinder Singh",
    title: "CEO of MGC",
    photo: { src: "/images/guests/khushwinder-singh.webp", alt: "Dr. Khushwinder Singh" },
  },
  {
    name: "Sandhya Purecha",
    title: "Author & Dancer",
    photo: { src: "/images/honouree-sandhya-purecha.webp", alt: "Sandhya Purecha" },
  },
  {
    name: "HH Lakshyaraj Singh Mewar",
    title: "Indian royal, businessman & philanthropist from Udaipur, Rajasthan",
    photo: headshot("1UXz6p5c-atv0b_fHJTBmwHGVoNNFeR8X", "HH Lakshyaraj Singh Mewar", {
      x: 0.2291, y: 0.0463, side: 0.6344, aspect: 0.955,
    }),
  },
  {
    name: "HH Nivritti Kumari Singh Mewar",
    title:
      "Member of the royal family of Udaipur, entrepreneur (owner of fashion brand Vottary) and corporate director",
    photo: headshot("1PL1VWF8pFGKfq1hojjpqlJymIhwv6fHy", "HH Nivritti Kumari Singh Mewar", {
      x: 0.3338, y: 0.1086, side: 0.4871, aspect: 0.666,
    }),
  },
  {
    name: "Dr. Amit Dubey",
    photo: headshot("1VkXMnxPqCh6hc9F3w0kAIS78gZ2m2z2m", "Dr. Amit Dubey", {
      x: 0.3907, y: 0.02, side: 0.372, aspect: 1.496,
    }),
  },
  {
    name: "Samir Modi",
    title: "Executive Director of Godfrey Phillips India",
    photo: headshot("1KM_WtHklCSKFn1brhekUddeV_dgK-rBg", "Samir Modi", {
      x: 0.1224, y: 0.0346, side: 0.5645, aspect: 0.669,
    }),
  },
  {
    name: "Manndakini Bora",
    photo: headshot("1fB8QKIVoTMK82Hy-uimgUpd54aPkm5V9", "Manndakini Bora", {
      x: 0.3737, y: 0.3025, side: 0.1643, aspect: 1.496,
    }),
  },
  {
    name: "Manoj Garg",
    title: "Vice Chairman, RLDA",
    // Two men in frame; the other is Dr. Amitabh Shrivastav, the festival's
    // founder, so the crop is pinned to the right-hand figure.
    photo: headshot("1oUSQh2CxyVbhoXHXCYnABShuJOf8XU2T", "Manoj Garg", {
      x: 0.5159, y: 0.0, side: 0.3071, aspect: 1.142,
    }),
  },
  {
    name: "Mukul Gupta",
    photo: headshot("1IIqkzeEzxfzSaL7HGTS7uByx7H5Qk4-n", "Mukul Gupta", {
      x: 0.362, y: 0.0189, side: 0.406, aspect: 1.496,
    }),
  },
  {
    name: "Gracy Singh",
    title: "Indian Actress",
    photo: portrait("19IzAiLL3ERraisSWwaegTeDKA3ClcpFy", "Gracy Singh", {
      x: 0.229, y: 0.150, side: 0.164, aspect: 1.500,
    }),
  },
  {
    name: "Vijay Mehta",
    photo: headshot("1VDQgQQOq4sxv9w3zPJ5NCAQkuhrMQUL8", "Vijay Mehta", {
      x: 0.0848, y: 0.0042, side: 0.6747, aspect: 0.769,
    }),
  },
  {
    name: "Boney Kapoor",
    title: "Indian Film Producer",
    photo: portrait("1x9ftX_2XJc1dLBAGybJuNhzQ6GnlA-zS", "Boney Kapoor", {
      x: 0.268, y: 0.205, side: 0.129, aspect: 1.510,
    }),
  },
  {
    name: "Sanjay Kapoor",
    title: "Indian Actor & Film Producer",
    photo: portrait("1QUxY-1_IGZEz9bnbzbiwzgFGdYPx7HDZ", "Sanjay Kapoor", {
      x: 0.121, y: 0.140, side: 0.094, aspect: 2.384,
    }),
  },
  {
    name: "Sandeep Marwah",
    title: "Film Producer",
    photo: portrait("1bu9OrN7VATbbopQbZYkJxSGA5wV3uOF5", "Sandeep Marwah", {
      x: 0.361, y: 0.102, side: 0.136, aspect: 1.499,
    }),
  },
  {
    // Also an honorary guest; the same square portrait serves both lists.
    name: "Sathya Sindhujha",
    title: "Founder of Chakrasiddh",
    photo: { src: "/images/guests/sathya-sindhujha.webp", alt: "Sathya Sindhujha" },
  },
];
