// Every string on the site comes from this file, and this file mirrors
// section 2 of HANDOVER.md exactly. tests/content.test.ts fails if they differ.
// Never change names, dates, times or honorifics here without changing the card.

export const TIME_ZONE = "Asia/Kolkata";

export type WeddingEvent = {
  /** Calendar day in India, ISO 8601 (YYYY-MM-DD). */
  date: string;
  /** Start time in India, 24-hour HH:mm. */
  start: string;
  timeZone: typeof TIME_ZONE;
  /** Printed exactly as on the card. */
  name: string;
  day: string;
  time: string;
};

const event = (
  date: string,
  start: string,
  name: string,
  day: string,
  time: string,
): WeddingEvent => ({ date, start, timeZone: TIME_ZONE, name, day, time });

export const wedding = {
  invocation: {
    salutation: "॥ श्री गणेशाय नमः ॥",
    shlok: [
      "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।",
      "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    ],
    title: "Wedding Invitation",
  },
  groom: {
    name: "Abhishek",
    lineage: "(Grand S/o Late Smt. Leela Devi & Sh. Mangat Ram)",
    address: "at VPO Jhalera, Tehsil & Distt. Una, H.P.",
  },
  bride: {
    with: "with",
    name: "Shveta",
    lineage: "(D/o Mrs. Neelam Sharma & Mr. Suman Sharma)",
    address: "at Village Dathwada, Tehsil & Distt. Una",
  },
  couple: {
    line: "Abhishek weds Shveta",
    date: "Saturday, 12th December 2026",
  },
  functions: {
    om: "ॐ",
    title: "Functions & Ceremonies",
    events: [
      event("2026-12-11", "10:00", "Haldi", "December 11th, 2026", "at 10 AM"),
      event("2026-12-11", "12:00", "Lunch", "December 11th, 2026", "at 12 PM"),
      event("2026-12-11", "15:00", "Mehndi", "December 11th, 2026", "at 3 PM"),
      event("2026-12-11", "20:00", "DJ Night", "December 11th, 2026", "at 8 PM"),
      event("2026-12-12", "19:00", "Marriage", "December 12th, 2026", "at 7 PM"),
    ],
  },
  venue: {
    label: "VENUE",
    name: "Dhusara, Sargam Palace",
    address: "Tehsil & Distt. Una, H.P.",
  },
  closing: {
    rsvp: "R.S.V.P.",
    phones: "M: 8894920866",
  },
  monogram: "A & S",
} as const;

export type Wedding = typeof wedding;
