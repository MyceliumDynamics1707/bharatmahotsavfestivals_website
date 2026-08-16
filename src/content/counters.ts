import type { Counter } from "./types";
import { editions } from "./editions.data";
import { recipients } from "./awards";
import { designers } from "./airwalks";

const countries = new Set(editions.map((e) => e.country));

/**
 * Derived from the content above rather than typed by hand, so these figures
 * cannot drift as editions and names are added.
 *
 * The original brief asked for a "number of people visited" counter. No
 * attendance figure was supplied, so it is left out rather than invented.
 */
export const counters: Counter[] = [
  {
    label: "Editions staged",
    value: editions.length,
    note: `Since ${editions[editions.length - 1].year}, across Europe, Asia and North America`,
  },
  {
    label: "Countries",
    value: countries.size,
    note: [...countries].join(" · "),
  },
  {
    label: "Bharat Gaurav Samman honourees",
    value: recipients.length,
    note: "Changemakers of distinction",
  },
  {
    label: "Airwalks designers",
    value: designers.length,
    note: "Established labels and emerging names",
  },
];
