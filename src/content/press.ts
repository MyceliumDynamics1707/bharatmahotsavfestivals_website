import type { PressClipping, PressGroup, PressPrint, PressVideo } from "./types";

/**
 * Everything on this page comes from /content/PRESS BHARAT MAHOTSAV.docx.
 *
 * The document is a scrapbook: eleven headings, and under each one the cuttings
 * and screengrabs for that event. It carries no per-cutting captions, so
 * `outlet` is filled in only where a masthead is legible on the scan itself —
 * the rest are left unattributed rather than guessed at.
 */

/** Shorthand so each cutting reads as one line. */
const clip = (
  src: string,
  width: number,
  height: number,
  alt: string,
  outlet?: string,
): PressClipping => ({ src: `/images/press/${src}.webp`, width, height, alt, outlet });

/**
 * The cuttings, in the document's own order.
 *
 * Twelve of the London 2022 items were screenshots of a browser window. The
 * window chrome — tabs, address bar, bookmarks and the taskbar — has been
 * cropped away, because it carried the account and browsing state of whoever
 * took the screenshots. The article URLs they showed are listed in
 * `printCoverage` below instead, which is the more useful half anyway.
 */
export const pressGroups: PressGroup[] = [
  {
    slug: "oslo-2022",
    title: "Bharat Mahotsav — Festival of One India",
    place: "Oslo, Norway",
    dates: "8th – 12th September 2022",
    edition: "oslo-2022",
    clippings: [
      clip("oslo-2022-01", 950, 953, "“Bharat Mahotsav Festival of One India @Oslo Norway 2022” — English cutting"),
      clip("oslo-2022-02", 1018, 921, "“भारत महोत्सव 2022 नॉर्वे से लंदन तक” — Hindi cutting"),
      clip("oslo-2022-03", 524, 1280, "“Bharat Mahotsav Festival of One India @Oslo, Norway 2022” — single-column report"),
      clip("oslo-2022-04", 950, 953, "“Bharat Mahotsav Festival of One India @Oslo Norway 2022” — English cutting"),
      clip("oslo-2022-05", 997, 409, "“भारत महोत्सव 2022 नॉर्वे से लंदन तक” — Hindi cutting"),
      clip("oslo-2022-06", 871, 1280, "“भारत महोत्सव 2022 नॉर्वे से लंदन तक” — Hindi cutting"),
      clip("oslo-2022-07", 719, 694, "“भारत महोत्सव–2022 नॉर्वे से लंदन तक” — Hindi cutting"),
      clip("oslo-2022-08", 1023, 607, "“Bharat Mahotsav Festival of One India @Oslo, Norway 2022” — English cutting"),
      clip("oslo-2022-09", 1023, 880, "“भारत महोत्सव 2022 नॉर्वे से लंदन तक” — Hindi cutting"),
      clip("oslo-2022-10", 1023, 940, "“Bharat Mahotsav Festival of One India @Oslo, Norway 2022”", "Sprouts News Network"),
    ],
  },
  {
    slug: "indore-2024",
    title: "World Art Day — Heritage Art Exhibition",
    place: "Indore, Madhya Pradesh",
    dates: "14 & 15 April 2024",
    edition: "indore-2024",
    clippings: [
      clip("indore-2024-01", 794, 746, "“वर्ल्ड आर्ट डे पर स्टेट प्रेस क्लब, म.प्र. के रूबरू कार्यक्रम में कला जगत के सुनहरे भविष्य के लिए हुई सार्थक चर्चा”"),
      clip("indore-2024-02", 940, 401, "“देश कला के क्षेत्र में दुनिया को टक्कर दे सकता है”", "Rajiv Times"),
      clip("indore-2024-03", 648, 524, "“कला संवर्धन के प्रावधान तो बहुत लेकिन अमल से दूर”"),
      clip("indore-2024-04", 940, 401, "“देश कला के क्षेत्र में दुनिया को टक्कर दे सकता है”"),
      clip("indore-2024-05", 984, 830, "“वर्ल्ड आर्ट डे पर स्टेट प्रेस क्लब, म.प्र. के रूबरू कार्यक्रम में कला जगत के सुनहरे भविष्य के लिए हुई सार्थक चर्चा”", "Aaj Tak"),
      clip("indore-2024-06", 984, 474, "“कला के संवर्धन के लिए प्रावधान तो बहुत सारे लेकिन व्यवहार में अमल से दूर”"),
    ],
  },
  {
    slug: "london-2024",
    title: "Bharat Mahotsav — Festival of One India (Swadeshi Connect)",
    place: "London, United Kingdom",
    dates: "16th – 18th February 2024",
    edition: "london-2024",
    clippings: [
      clip("london-2024-01", 959, 1512, "“Bharat Mahotsav Festival Illuminates London, celebrating ‘Amrit Kaal: Realising New India’s Vision 2047’”"),
      clip("london-2024-02", 565, 1503, "“भारत महोत्सव ने लंदन को रोशन किया, ‘अमृत काल: नए भारत के विजन 2047 को साकार’ का जश्न मनाया”"),
      clip("london-2024-03", 395, 1600, "“भारत महोत्सव ने लंदन को रोशन किया, ‘अमृत काल: नए भारत के विजन 2047 को साकार’ का जश्न मनाया”"),
      clip("london-2024-04", 818, 1533, "“Bharat Mahotsav Festival Illuminates London, celebrating ‘Amrit Kaal: Realising New India’s Vision 2047’”"),
      clip("london-2024-05", 719, 828, "“भारत महोत्सव महोत्सव ने लंदन को रोशन किया, अमृत काल—नए भारत के विजन 2047 को साकार का जश्न मनाया”"),
      clip("london-2024-06", 984, 377, "“भारत महोत्सव महोत्सव ने लंदन को रोशन किया, ‘अमृत काल: नए भारत के विजन 2047 को साकार’ का जश्न”"),
      clip("london-2024-07", 984, 389, "“भारत महोत्सव महोत्सव ने लंदन को रोशन किया, ‘अमृत काल: नए भारत के विजन 2047 को साकार’ का जश्न मनाया”"),
      clip("london-2024-08", 984, 1033, "“Bharat Mahotsav Festival Illuminates London, celebrating ‘Amrit Kaal: Realising New India’s Vision 2047’”"),
      clip("london-2024-09", 984, 1166, "“Bharat Mahotsav Festival Illuminates London, celebrating ‘Amrit Kaal: Realising New India’s Vision 2047’”", "Hummer"),
      clip("london-2024-10", 984, 1194, "“Bharat Mahotsav Festival Illuminates London, Realising New India’s Vision 2047”"),
    ],
  },
  {
    slug: "new-york-2023",
    title: "Bharat Mahotsav — Festival of One India",
    place: "New York, USA",
    dates: "24th – 28th August 2023",
    edition: "new-york-2023",
    clippings: [
      clip("new-york-2023-01", 394, 1040, "“USA Witnesses ‘Bharat Mahotsav — New York 2023’ Festival of One India”"),
      clip("new-york-2023-02", 690, 1089, "“USA Witnesses ‘Bharat Mahotsav — New York 2023’ Festival of One India”", "The Citizen Times"),
      clip("new-york-2023-03", 890, 1443, "“USA Witnesses Bharat Mahotsav — New York 2023 Festival of One India”"),
      clip("new-york-2023-04", 531, 1600, "“USA Witnesses ‘Bharat Mahotsav — New York 2023’ Festival of One India”"),
      clip("new-york-2023-05", 719, 948, "“USA Witnesses ‘Bharat Mahotsav — New York 2023’ Festival of One India”", "The Citizen Times"),
      clip("new-york-2023-06", 984, 702, "“USA Witnesses Bharat Mahotsav — New York 2023 Festival of One India”"),
      clip("new-york-2023-07", 984, 827, "“USA Witnesses Bharat Mahotsav — New York 2023 Festival of One India”"),
      clip("new-york-2023-08", 984, 923, "“USA Witnesses ‘Bharat Mahotsav — New York 2023’ Festival of One India”"),
    ],
  },
  {
    slug: "london-2023",
    title: "Bharat Mahotsav — Festival of One India (Swadeshi Connect)",
    place: "London, United Kingdom",
    dates: "10 May – 15 May 2023",
    edition: "london-2023",
    clippings: [
      clip("london-2023-01", 917, 466, "“लंदन में भारत महोत्सव ‘एक भारत का त्योहार’ मनाया गया”"),
      clip("london-2023-02", 618, 1280, "“लंदन में भारत महोत्सव ‘एक भारत का त्योहार’ मनाया गया”"),
      clip("london-2023-03", 942, 842, "“लंदन में भारत महोत्सव ‘एक भारत का त्योहार’ मनाया गया”"),
      clip("london-2023-04", 877, 1280, "“लंदन में भारत महोत्सव ‘एक भारत का त्योहार’ मनाया गया”"),
      clip("london-2023-05", 984, 436, "“Capital of England, London witnessed Bharat Mahotsav Festival of One India”"),
      clip("london-2023-06", 984, 1196, "“Capital of England, London witnessed Bharat Mahotsav Festival of One India”"),
    ],
  },
  {
    slug: "hollywood-2022",
    title: "Bharat Mahotsav — Festival of One India",
    place: "Hollywood, USA",
    dates: "10th – 12th November 2022",
    edition: "hollywood-2022",
    clippings: [
      clip("hollywood-2022-01", 993, 797, "“Hollywood, USA witnessed ‘Bharat Mahotsav’ Festival of One India”"),
      clip("hollywood-2022-02", 996, 811, "“Hollywood, USA witnessed Bharat Mahotsav Festival of One India”"),
      clip("hollywood-2022-03", 1004, 1089, "“Hollywood, USA witnessed ‘Bharat Mahotsav’ Festival of One India”"),
      clip("hollywood-2022-04", 316, 1280, "“USA Witnesses ‘Bharat Mahotsav’ Festival of One India”"),
      clip("hollywood-2022-05", 987, 625, "“हॉलीवुड, यूएसए ने एक भारत का ‘भारत महोत्सव’ महोत्सव देखा”"),
      clip("hollywood-2022-06", 855, 878, "“हॉलीवुड, यूएसए ने एक भारत का ‘भारत महोत्सव’ महोत्सव देखा”"),
      clip("hollywood-2022-07", 931, 630, "“हॉलीवुड, यूएसए ने एक भारत का ‘भारत महोत्सव’ महोत्सव देखा”"),
      clip("hollywood-2022-08", 1023, 408, "“Hollywood, USA witnessed ‘Bharat Mahotsav’ Festival of One India”"),
      clip("hollywood-2022-09", 1023, 416, "“हॉलीवुड, यूएसए ने एक भारत का ‘भारत महोत्सव’ महोत्सव देखा”"),
      clip("hollywood-2022-10", 1023, 728, "“हॉलीवुड, यूएसए ने एक भारत का ‘भारत महोत्सव’ महोत्सव देखा”"),
    ],
  },
  {
    slug: "london-2022",
    title: "Bharat Mahotsav — Festival of One India",
    place: "London, United Kingdom",
    dates: "20th – 25th April 2022",
    edition: "london-2022",
    clippings: [
      clip("london-2022-01", 611, 1280, "“भारत महोत्सव ‘एक भारत का महोत्सव’ @ लंदन 2022”"),
      clip("london-2022-02", 805, 1280, "“Bharat Mahotsav Festival of One India @London 2022”", "Viewer Choice News"),
      clip("london-2022-03", 611, 1280, "“भारत महोत्सव ‘एक भारत का महोत्सव’ @ लंदन 2022”"),
      clip("london-2022-04", 1015, 779, "“भारत महोत्सव एक भारत का महोत्सव @ लंदन 2022”"),
      clip("london-2022-05", 982, 848, "“Bharat Mahotsav Festival of One India @London 2022”"),
      clip("london-2022-06", 1015, 779, "“भारत महोत्सव एक भारत का महोत्सव @ लंदन 2022”"),
      clip("london-2022-07", 805, 1280, "“Bharat Mahotsav Festival of One India @London 2022”", "Viewer Choice News"),
      clip("london-2022-08", 1023, 369, "“भारत महोत्सव एक भारत का महोत्सव @ लंदन 2022”"),
      clip("london-2022-09", 1023, 369, "“भारत महोत्सव एक भारत का महोत्सव @ लंदन 2022”"),
      clip("london-2022-10", 1023, 529, "“Bharat Mahotsav Festival of One India @London 2022”"),
      clip("london-2022-11", 1007, 467, "“Bharat Mahotsav” Festival of One India at London 2022", "Hindustan Saga"),
      clip("london-2022-12", 1007, 467, "“Bharat Mahotsav” Festival of One India at London 2022", "News Outlook"),
      clip("london-2022-13", 1007, 467, "“Bharat Mahotsav” Festival of One India at London 2022", "Let India Shine"),
      clip("london-2022-14", 1007, 467, "“Bharat Mahotsav” Festival of One India at London 2022", "News Streamline"),
      clip("london-2022-15", 1007, 467, "“Bharat Mahotsav” Festival of One India at London 2022", "Republic News India on Dailyhunt"),
      clip("london-2022-16", 1007, 467, "“Bharat Mahotsav” Festival of One India at London 2022", "Abhyuday Times"),
      clip("london-2022-17", 1007, 467, "“Bharat Mahotsav” Festival of One India at London 2022", "Times Bulletin"),
      clip("london-2022-18", 1007, 467, "“Bharat Mahotsav” Festival of One India at London 2022", "RD Times"),
      clip("london-2022-19", 1007, 467, "“Bharat Mahotsav” Festival of One India at London 2022", "Republic News India"),
      clip("london-2022-20", 1007, 467, "“Bharat Mahotsav” Festival of One India at London 2022", "Indian Sentinel"),
      clip("london-2022-21", 1007, 467, "“Bharat Mahotsav” Festival of One India at London 2022", "The Indian Bulletin"),
      clip("london-2022-22", 1007, 467, "“Bharat Mahotsav” Festival of One India at London 2022", "The Fortune India"),
      clip("london-2022-23", 1023, 600, "Broadcast still — “लंदन में मनाया गया ‘भारत महोत्सव’”", "Times Now Navbharat"),
      clip("london-2022-24", 1023, 600, "Broadcast still — “लंदन में आज़ादी के अमृत महोत्सव में दिखा जोश”", "GNT Express"),
      clip("london-2022-25", 1023, 607, "Broadcast still — “कॉन्फ्लूएंस संस्था की पहल, अमृत महोत्सव का आयोजन”", "Aaj Tak"),
      clip("london-2022-26", 1023, 790, "“Bharat Mahotsav Festival of One India @London 2022”"),
      clip("london-2022-27", 1023, 1113, "“Bharat Mahotsav Festival of One India @London 2022”"),
      clip("london-2022-28", 1023, 1257, "“Confluence organises Bharat Mahotsav in London”", "India Daily"),
    ],
  },
  {
    slug: "zurich-2021",
    title: "Bharat Mahotsav — Festival of One India",
    place: "Zurich, Switzerland",
    dates: "20th – 24th November 2021",
    edition: "zurich-2021",
    clippings: [
      clip("zurich-2021-01", 1007, 1280, "“Overwhelming response to Bharat Mahotsav 2021 celebrations in Zurich”", "Hindustan Times"),
      clip("zurich-2021-02", 1023, 714, "“Celebrating India’s heritage in Zurich”"),
      clip("zurich-2021-03", 1023, 1284, "“Celebrating India’s heritage in Zurich” — the printed page"),
    ],
  },
  {
    slug: "mehndi-utsav",
    title: "Bharat Mahotsav presents Mehndi Utsav",
    place: "New Delhi, India",
    clippings: [
      clip("mehndi-utsav-01", 804, 1280, "“Diplomats get a taste of India at Meenakshi Lekhi’s Karwa Chauth bash in Delhi”"),
      clip("mehndi-utsav-02", 792, 636, "Broadcast still — “दिल्ली में करवाचौथ पर रंगारंग कार्यक्रम”"),
      clip("mehndi-utsav-03", 1023, 1148, "“करवा चौथ उत्सव में पहुंचीं केंद्रीय विदेश राज्य मंत्री मीनाक्षी लेखी”"),
    ],
  },
  {
    slug: "modification",
    title: "Bharat Mahotsav — Festival of One India presents Modification",
    place: "New Delhi, India",
    clippings: [
      clip("modification-01", 898, 1600, "“Confluence hosts Bharat Mahotsav, Festival of One India in the city”", "HT City"),
      clip("modification-02", 936, 1280, "“Confluence hosts Bharat Mahotsav, Festival of One India in the city”", "HT City Time Out"),
      clip("modification-03", 774, 1280, "“Confluence hosts Bharat Mahotsav, Festival of One India in the city” — the full page", "HT City Time Out"),
      clip("modification-04", 634, 1280, "“Confluence hosts Bharat Mahotsav, Festival of One India in the city”", "Hindustan Times"),
      clip("modification-05", 1023, 708, "“A festival to celebrate India’s rich heritage”"),
      clip("modification-06", 1023, 874, "“Confluence hosts Bharat Mahotsav, Festival of One India in the city”", "HT City Time Out"),
    ],
  },
  {
    slug: "london-2019",
    // The press document heads this section "Bharat Conclave (2nd) & Aavarhan
    // (2nd), London, 2019"; the editions document spells it "Aavaran", which is
    // what the rest of the site uses, so that spelling is kept here too.
    title: "Bharat Conclave (2nd) & Aavaran (2nd)",
    place: "London, United Kingdom",
    dates: "2019",
    edition: "london-2019",
    clippings: [
      clip("london-2019-01", 540, 1280, "“City Digest — Three-day buyer-seller meet from March 21”"),
      clip("london-2019-02", 924, 686, "“बनारसी साड़ी में रैंप पर बिखेरेंगी जलवा”"),
      clip("london-2019-03", 719, 727, "“हिंडटेक्स 21 अप्रैल से — भारतीय फैब्रिक की हो इंटरनेशनल ब्रांडिंग”"),
      clip("london-2019-04", 1023, 575, "The press conference in progress"),
      clip("london-2019-05", 1023, 575, "The Aavaran and Hindtex press conference panel"),
    ],
  },
];

/** Every cutting in the document, flattened — used for the page's counter. */
export const clippingCount = pressGroups.reduce((n, g) => n + g.clippings.length, 0);

/**
 * The home page teaser. These four are picked for carrying a legible masthead,
 * so the strip reads as attributed coverage rather than anonymous newsprint.
 */
const FEATURED = new Set(
  ["new-york-2023-02", "london-2022-28", "zurich-2021-01", "modification-02"].map(
    (name) => `/images/press/${name}.webp`,
  ),
);

export const featuredClippings: PressClipping[] = pressGroups
  .flatMap((group) => group.clippings)
  .filter((clipping) => FEATURED.has(clipping.src));

/**
 * The online coverage of London 2022. Each outlet was read off the address bar
 * of a screenshot in the press document, and each URL has been checked to still
 * resolve to the article it shows.
 *
 * Nothing else in the document carries a URL, so this list covers one edition
 * only — the rest of the coverage is on the page as scans.
 */
export const printCoverage: PressPrint[] = [
  {
    publication: "Hindustan Saga",
    headline: "“Bharat Mahotsav” Festival of One India at London 2022",
    date: "16 May 2022",
    url: "https://hindustansaga.com/bharat-mahotsav-festival-of-one-india-at-london-2022/",
  },
  {
    publication: "News Outlook",
    headline: "“Bharat Mahotsav” Festival of One India at London 2022",
    date: "16 May 2022",
    url: "https://news-outlook.com/bharat-mahotsav-festival-of-one-india-at-london-2022/",
  },
  {
    publication: "Let India Shine",
    headline: "“Bharat Mahotsav” Festival of One India at London 2022",
    date: "16 May 2022",
    url: "https://letindiashine.com/bharat-mahotsav-festival-of-one-india-at-london-2022/",
  },
  {
    publication: "News Streamline",
    headline: "“Bharat Mahotsav” Festival of One India at London 2022",
    date: "17 May 2022",
    url: "https://newsstreamline.com/bharat-mahotsav-festival-of-one-india-at-london-2022/",
  },
  {
    publication: "Abhyuday Times",
    headline: "“Bharat Mahotsav” Festival of One India at London 2022",
    date: "16 May 2022",
    url: "https://abhyudaytimes.com/bharat-mahotsav-festival-of-one-india-at-london-2022/",
  },
  {
    publication: "Times Bulletin",
    headline: "“Bharat Mahotsav” Festival of One India at London 2022",
    date: "17 May 2022",
    url: "https://times-bulletin.com/bharat-mahotsav-festival-of-one-india-at-london-2022/",
  },
  {
    publication: "RD Times",
    headline: "“Bharat Mahotsav” Festival of One India at London 2022",
    date: "17 May 2022",
    url: "https://rdtimes.in/bharat-mahotsav-festival-of-one-india-at-london-2022/",
  },
  {
    publication: "Republic News India",
    headline: "“Bharat Mahotsav” Festival of One India at London 2022",
    date: "17 May 2022",
    url: "https://republicnewsindia.com/bharat-mahotsav-festival-of-one-india-at-london-2022/",
  },
  {
    publication: "Indian Sentinel",
    headline: "“Bharat Mahotsav” Festival of One India at London 2022",
    date: "16 May 2022",
    url: "https://indiansentinel.in/bharat-mahotsav-festival-of-one-india-at-london-2022/",
  },
  {
    publication: "The Indian Bulletin",
    headline: "“Bharat Mahotsav” Festival of One India at London 2022",
    date: "17 May 2022",
    url: "https://theindianbulletin.com/bharat-mahotsav-festival-of-one-india-at-london-2022/",
  },
  {
    publication: "The Fortune India",
    headline: "“Bharat Mahotsav” Festival of One India at London 2022",
    date: "17 May 2022",
    url: "https://thefortuneindia.com/bharat-mahotsav-festival-of-one-india-at-london-2022/",
  },
];

/**
 * Broadcast and channel coverage. The first two are the links given at the top
 * of the press document; the rest are the videos already embedded on
 * bharatmahotsavfestivals.com. Titles are the real ones, read from YouTube.
 *
 * Nothing is uploaded — <VideoEmbed /> builds the URL from the id and loads the
 * player only once a viewer presses play. To add more, paste the id from a
 * YouTube URL (the part after `v=`).
 */
export const videoCoverage: PressVideo[] = [
  {
    provider: "youtube",
    id: "xZLxHZOZtho",
    poster: { src: "/images/video-xZLxHZOZtho.webp", alt: "Zee News report on Bharat Mahotsav in Oslo" },
    title: "“Bharat Mahotsav” 2022 celebration in Oslo, Norway",
    outlet: "Zee News",
    date: "Oslo 2022",
  },
  {
    provider: "youtube",
    id: "4pHQsKHWVw0",
    poster: { src: "/images/video-4pHQsKHWVw0.webp", alt: "India TV report on Bharat Mahotsav in Oslo" },
    title: "“Bharat Mahotsav” 2022 celebration in Oslo, Norway — Super 100 Non-Stop News",
    outlet: "India TV",
    date: "Oslo 2022",
  },
  {
    provider: "youtube",
    id: "KI3zhIG5gHo",
    poster: { src: "/images/video-KI3zhIG5gHo.webp", alt: "Bharat Mahotsav on 'Out and About', part one" },
    title: "Bharat Mahotsav's Global Recognition on 'Out and About' — Part 1",
    outlet: "Out and About",
    date: "London 2024",
  },
  {
    provider: "youtube",
    id: "oRfo3mRXjpc",
    poster: { src: "/images/video-oRfo3mRXjpc.webp", alt: "Bharat Mahotsav on 'Out and About', part two" },
    title: "Bharat Mahotsav's Global Recognition on 'Out and About' — Part 2",
    outlet: "Out and About",
    date: "London 2024",
  },
  {
    provider: "youtube",
    id: "Uxt4JaYZQTk",
    poster: { src: "/images/video-Uxt4JaYZQTk.webp", alt: "Times Square celebrates the Festival of One India" },
    title: "Times Square celebrates the Festival of One India",
    outlet: "Bharat Mahotsav",
    date: "New York 2023",
  },
  {
    provider: "youtube",
    id: "Bq9ia5yfgHQ",
    poster: { src: "/images/video-Bq9ia5yfgHQ.webp", alt: "Bharat Mahotsav 2022 in London" },
    title: "Bharat Mahotsav 2022 — London",
    outlet: "Bharat Mahotsav",
    date: "London 2022",
  },
];
