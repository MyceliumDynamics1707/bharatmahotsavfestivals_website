import type { Guest } from "./types";

/**
 * The honorary guests listed on bharatmahotsavfestivals.com/our-honory-guests-1,
 * in the order that page gives them.
 *
 * These are guests of the festival, NOT Bharat Gaurav Sanman recipients — the
 * two lists overlap by six names (Sandhya Purecha, Dnyaneshwar Mulay, Kalli
 * Purie, Vijay Mehta, HH Lakshyaraj Singh Mewar and Dr. Amit Dubey) but they
 * are different honours and are shown separately.
 *
 * Departs from the source page at the client's instruction.
 *   Out: Lord Rami Ranger, Dr. Vaibhav Kenchamba, Dr. Ruby Bakshi Khurdi,
 *        Dr. John Thomas Prade, Rachana Chourasia Rajendran,
 *        Rashida Rajkotwala.
 *   In:  HH Lakshyaraj Singh Mewar and Dr. Amit Dubey, whose portraits come
 *        from the same frames the honours roll uses, and Saurabh Gupta and
 *        Sathya Sindhujha and Dr. Khushwinder Singh, supplied directly.
 *
 * Names are set in sentence case; the source page shouts most of them. Roles
 * are reproduced as written, including the source's own abbreviations.
 * Portraits were downloaded from that page and squared into /public, so they
 * survive the site moving to this domain.
 */
export const guests: Guest[] = [
  {
    name: "Smt. Meenakshi Lekhi",
    role: "Honorable Minister of state for External Affairs and Culture of India",
    photo: { src: "/images/guests/meenakshi-lekhi.webp", alt: "Smt. Meenakshi Lekhi" },
  },
  {
    name: "Lord Raj Loomba CBE",
    role: "Member of the House of Lords of the United Kingdom",
    photo: { src: "/images/guests/raj-loomba-cbe.webp", alt: "Lord Raj Loomba CBE" },
  },
  {
    name: "Hon'ble Randhir Jaiswal",
    role: "Official Spokesperson of the Ministry of External Affairs of India",
    photo: { src: "/images/guests/randhir-jaiswal.webp", alt: "Hon'ble Randhir Jaiswal" },
  },
  {
    name: "Ms. Sandhya Purecha",
    role: "The Chairperson Sangeet Natak Akademi Govt. of India",
    photo: { src: "/images/guests/sandhya-purecha.webp", alt: "Ms. Sandhya Purecha" },
  },
  {
    name: "HH Lakshyaraj Singh Mewar",
    role: "Indian royal, businessman & philanthropist from Udaipur, Rajasthan",
    photo: {
      src: "/images/guests/lakshyaraj-singh-mewar.webp",
      alt: "HH Lakshyaraj Singh Mewar",
    },
  },
  {
    // No designation for him on the festival's own site, so the line is left off
    // rather than guessed at.
    name: "Dr. Amit Dubey",
    photo: { src: "/images/guests/amit-dubey.webp", alt: "Dr. Amit Dubey" },
  },
  {
    name: "Dilip Chauhan",
    role: "Deputy Commissioner for Trade, Investment and Innovation",
    photo: { src: "/images/guests/dilip-chauhan.webp", alt: "Dilip Chauhan" },
  },
  {
    name: "Dr. Dnyaneshwar Mulay",
    role: "Indian career diplomat, urrent - Member of the National Human Rights Commission in India. former secretary of the Ministry of External Affairs and General Consul New York",
    photo: { src: "/images/guests/dnyaneshwar-mulay.webp", alt: "Dr. Dnyaneshwar Mulay" },
  },
  {
    name: "Dr. Sadhna Shanker",
    role: "Finance & author of science fiction",
    photo: { src: "/images/guests/sadhna-shanker.webp", alt: "Dr. Sadhna Shanker" },
  },
  {
    name: "Kalli Purie",
    role: "The Vice - Chairperson of the India Today Group",
    photo: { src: "/images/guests/kalli-purie.webp", alt: "Kalli Purie" },
  },
  {
    name: "Dame Dr Munni Irone",
    role: "The Royal Queen Of Beverly Hills",
    photo: { src: "/images/guests/munni-irone.webp", alt: "Dame Dr Munni Irone" },
  },
  {
    name: "Dr. Vijay Mehta",
    role: "Chairman - MEFCON Hon. Consul General Romania",
    photo: { src: "/images/guests/vijay-mehta.webp", alt: "Dr. Vijay Mehta" },
  },
  {
    name: "Dr. Mohd. Amin",
    role: "Advisor",
    photo: { src: "/images/guests/mohd-amin.webp", alt: "Dr. Mohd. Amin" },
  },
  {
    name: "Dr. Jyotsna Suri",
    role: "CMD, The Lalit Suri Hospitality Group",
    photo: { src: "/images/guests/jyotsna-suri.webp", alt: "Dr. Jyotsna Suri" },
  },
  {
    name: "Dr. Narinder Dhrur Batra",
    role: "ember International Olympic Committee from 2019 to 2022. President International Hockey Federation from 2016 to 2022. President Indian Olympic Association from 2017 to 2022. President Commonwealth Games Association of India from 2017 to 2022",
    photo: { src: "/images/guests/narinder-dhrur-batra.webp", alt: "Dr. Narinder Dhrur Batra" },
  },
  {
    name: "Ms. Manju Gaur",
    role: "GAURS GROUP DIRECTOR",
    photo: { src: "/images/guests/manju-gaur.webp", alt: "Ms. Manju Gaur" },
  },
  {
    name: "Mayor Eric L. Adams",
    role: "110th Mayor of New York City",
    photo: { src: "/images/guests/eric-l-adams.webp", alt: "Mayor Eric L. Adams" },
  },
  {
    name: "Dr. Khushwinder Singh",
    role: "CEO of MGC",
    photo: { src: "/images/guests/khushwinder-singh.webp", alt: "Dr. Khushwinder Singh" },
  },
  {
    name: "Saurabh Gupta",
    role: "Strategic Business Leader & Global Trade Advisor",
    photo: { src: "/images/guests/saurabh-gupta.webp", alt: "Saurabh Gupta" },
  },
  {
    name: "Sathya Sindhujha",
    role: "Founder of Chakrasiddh",
    photo: { src: "/images/guests/sathya-sindhujha.webp", alt: "Sathya Sindhujha" },
  },
  {
    name: "Dr. Vivek Singh",
    role: "\"BHARAT RISING OF VISHWA GURU\"",
    photo: { src: "/images/guests/vivek-singh.webp", alt: "Dr. Vivek Singh" },
  },
  {
    name: "Raj Kumari Ratna Singh",
    role: "Ex. Member of Parliament, Lok Sabha",
    photo: { src: "/images/guests/raj-kumari-ratna-singh.webp", alt: "Raj Kumari Ratna Singh" },
  },
  {
    name: "Mr. Vikram Shankar",
    role: "Entrepreneur And Creative Fund Engineer Major (Mba)in Finance Ma In Mass Communication Member Of Icsti (Moscow)",
    photo: { src: "/images/guests/vikram-shankar.webp", alt: "Mr. Vikram Shankar" },
  },
  {
    name: "Mr. Naveen Shah",
    role: "President and CEO of Navika Capital Group",
    photo: { src: "/images/guests/naveen-shah.webp", alt: "Mr. Naveen Shah" },
  },
  {
    name: "Mr. Shudh Prakash Singh",
    role: "Executive Partner Hyatt Wall Street - Navika Capital Group CEO JGroup",
    photo: { src: "/images/guests/shudh-prakash-singh.webp", alt: "Mr. Shudh Prakash Singh" },
  },
  {
    name: "Dr. Raj Bhayani",
    role: "President New York ENT Institute Brooklyn NY",
    photo: { src: "/images/guests/raj-bhayani.webp", alt: "Dr. Raj Bhayani" },
  },
  {
    name: "Mr. Chandrakant C Patel",
    role: "Chair Indian Business Association (IBA)",
    photo: { src: "/images/guests/chandrakant-c-patel.webp", alt: "Mr. Chandrakant C Patel" },
  },
  {
    name: "Ashok Shrivastav",
    role: "Senior Editor Doordarshan News",
    photo: { src: "/images/guests/ashok-shrivastav.webp", alt: "Ashok Shrivastav" },
  },
  {
    name: "Dr. Mickey Mehta",
    role: "Double Doctorate in Holistic Health and Life Sciences",
    photo: { src: "/images/guests/mickey-mehta.webp", alt: "Dr. Mickey Mehta" },
  },
  {
    name: "Chris Eubank",
    role: "British Former Professional Boxer",
    photo: { src: "/images/guests/chris-eubank.webp", alt: "Chris Eubank" },
  },
  {
    name: "Jude Elie",
    role: "Presidential Candidate Haiti",
    photo: { src: "/images/guests/jude-elie.webp", alt: "Jude Elie" },
  },
  {
    name: "J. C. Chaudhry",
    role: "Chairman at Aakash Educational Services Limited (AESL)",
    photo: { src: "/images/guests/j-c-chaudhry.webp", alt: "J. C. Chaudhry" },
  },
  {
    name: "Manoj Gaur",
    role: "Chairman and Managing Director of the Gaurs Group",
    photo: { src: "/images/guests/manoj-gaur.webp", alt: "Manoj Gaur" },
  },
  {
    name: "Pruthvi Raj Reddy Gillella",
    role: "Entrepreneur , Investors and Turnaround Specialist",
    photo: { src: "/images/guests/pruthvi-raj-reddy-gillella.webp", alt: "Pruthvi Raj Reddy Gillella" },
  },
  {
    name: "Ms. Ruby Raza",
    role: "Lyca Radion London, United Kingdom",
    photo: { src: "/images/guests/ruby-raza.webp", alt: "Ms. Ruby Raza" },
  },
  {
    name: "Mohan Singh Varma",
    role: "Ex. Councilor of Norway",
    photo: { src: "/images/guests/mohan-singh-varma.webp", alt: "Mohan Singh Varma" },
  },
  {
    name: "Satinder Singh Rekhi",
    role: "CEO - R SYSTEMS",
    photo: { src: "/images/guests/satinder-singh-rekhi.webp", alt: "Satinder Singh Rekhi" },
  },
  {
    name: "Shiv Kumar Mittal",
    role: "Chairman - ALL INDIA MOTOR TRANSPORT CONGRESS",
    photo: { src: "/images/guests/shiv-kumar-mittal.webp", alt: "Shiv Kumar Mittal" },
  },
  {
    name: "Mr. Kunal Gupta",
    role: "DIRECTOR K. R. Mangalam Group of Schools and University",
    photo: { src: "/images/guests/kunal-gupta.webp", alt: "Mr. Kunal Gupta" },
  },
  {
    name: "Ar. Gurpreet Singh Shah",
    role: "Principal of Architect , Creative Group, New Delhi Events",
    photo: { src: "/images/guests/gurpreet-singh-shah.webp", alt: "Ar. Gurpreet Singh Shah" },
  },
  {
    name: "Dr. Sanjeev Chaudhary",
    role: "Consultant Chaudhary Hospital - Nagpur",
    photo: { src: "/images/guests/sanjeev-chaudhary.webp", alt: "Dr. Sanjeev Chaudhary" },
  },
];
