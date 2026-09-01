import type { Recipient } from "./types";

export const awardsIntro = {
  title: "Bharat Gaurav Samman",
  quote:
    "Recognizing individuals of substance whose excellence has made a positive impact on society.",
  blurb:
    "The Bharat Gaurav Samman honours changemakers of distinction — voices whose contribution to society, culture and enterprise has left an indelible mark. Recipients are presented before a gathering of global elites, and networked amongst peers of equal standing, in a felicitation befitting their achievements.",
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
  alt: `${name} receiving the Bharat Gaurav Samman`,
  crop,
});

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
    name: "Amruta Fadnavis",
    title: "Indian Banker, Professional Playback Singer & Social Activist",
  },
  {
    name: "Kalli Purie",
    title: "Vice Chairperson & Executive Editor in Chief, India Today Group",
    photo: portrait("1g8G6-mZ-47prBUh7tLl88DMiZkqdtM8A", "Kalli Purie", {
      x: 0.452, y: 0.212, side: 0.115, aspect: 1.333,
    }),
  },
  { name: "Sandhya Purecha", title: "Author & Dancer" },
  {
    name: "HH Lakshyaraj Singh Mewar",
    title: "Indian royal, businessman & philanthropist from Udaipur, Rajasthan",
  },
  {
    name: "HH Nivritti Kumari Singh Mewar",
    title:
      "Member of the royal family of Udaipur, entrepreneur (owner of fashion brand Vottary) and corporate director",
  },
  { name: "Samir Modi", title: "Executive Director of Godfrey Phillips India" },
  { name: "Dr. Amit Dubey" },
  {
    name: "Dhyaneshwar Mulay",
    title: "Author & Former High Commissioner of India to Maldives",
  },
  { name: "Manndakini Bora" },
  { name: "Manoj Garg", title: "Vice Chairman, RLDA" },
  { name: "Mukul Gupta" },
  {
    name: "Gracy Singh",
    title: "Indian Actress",
    photo: portrait("19IzAiLL3ERraisSWwaegTeDKA3ClcpFy", "Gracy Singh", {
      x: 0.229, y: 0.150, side: 0.164, aspect: 1.500,
    }),
  },
  { name: "Vijay Mehta" },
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
];
