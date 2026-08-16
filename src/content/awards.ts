import type { Recipient } from "./types";

export const awardsIntro = {
  title: "Bharat Gaurav Samman",
  quote:
    "Recognizing individuals of substance whose excellence has made a positive impact on society.",
  blurb:
    "The Bharat Gaurav Samman honours changemakers of distinction — voices whose contribution to society, culture and enterprise has left an indelible mark. Recipients are presented before a gathering of global elites, and networked amongst peers of equal standing, in a felicitation befitting their achievements.",
};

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
  { name: "Gracy Singh", title: "Indian Actress" },
  { name: "Vijay Mehta" },
  { name: "Boney Kapoor", title: "Indian Film Producer" },
  { name: "Sanjay Kapoor", title: "Indian Actor & Film Producer" },
  { name: "Sandeep Marwah", title: "Film Producer" },
];
