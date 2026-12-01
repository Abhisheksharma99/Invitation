import { wedding } from "@content/wedding";

// When every line of the film appears. tests/film.test.ts checks that each
// line then stays readable for at least 1 second plus 0.3 seconds per word.

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

/** Seconds a line takes to arrive (fade and rise) unless it says otherwise. */
export const SETTLE = 0.3;

export type Line = {
  text: string;
  /** Seconds into its scene at which the line starts to appear. */
  at: number;
  /** Seconds until it is fully readable. */
  settle: number;
};

const line = (text: string, at: number, settle = SETTLE): Line => ({ text, at, settle });

const w = wedding;

export const FILM = {
  invocation: {
    seconds: 7,
    salutation: line(w.invocation.salutation, 0.9),
    shlok: w.invocation.shlok.map((text, n) => line(text, 1.4 + n * 0.5)),
    title: line(w.invocation.title, 2.5),
  },
  // The couple, as on the website: two arches side by side. His doors open,
  // her veil lifts, the varmala joins them, then their line and the date.
  meeting: {
    seconds: 16,
    groomName: line(w.groom.name, 1.7, 0.5),
    groomLineage: line(w.groom.lineage, 2.3),
    groomAddress: line(w.groom.address, 2.7),
    with: line(w.bride.with, 5.0),
    brideName: line(w.bride.name, 6.7, 0.5),
    brideLineage: line(w.bride.lineage, 7.3),
    brideAddress: line(w.bride.address, 7.7),
    couple: line(w.couple.line, 11.4, 0.5),
    date: line(w.couple.date, 12.0),
  },
  // The five functions, one under the other as on the card, arriving in turn.
  functions: {
    seconds: 17,
    om: line(w.functions.om, 0.2),
    title: line(w.functions.title, 0.5),
    events: w.functions.events.map((event, n) => ({
      name: line(event.name, 1.6 + n * 2.4),
      day: line(event.day, 1.8 + n * 2.4),
      time: line(event.time, 2.0 + n * 2.4),
    })),
  },
  venue: {
    seconds: 8,
    label: line(w.venue.label, 0.4),
    name: line(w.venue.name, 0.8),
    address: line(w.venue.address, 1.2),
  },
  closing: {
    seconds: 12,
    monogram: line(w.monogram, 0.3, 0.9),
    rsvp: line(w.closing.rsvp, 1.6),
    phones: line(w.closing.phones, 1.9),
  },
};

/** Scene lengths in film order. */
export const SCENE_SECONDS = [
  FILM.invocation.seconds,
  FILM.meeting.seconds,
  FILM.functions.seconds,
  FILM.venue.seconds,
  FILM.closing.seconds,
];

export const TOTAL_FRAMES = Math.round(SCENE_SECONDS.reduce((a, b) => a + b, 0) * FPS);
