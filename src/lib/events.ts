import { wedding, type WeddingEvent } from "@content/wedding";

// India has no daylight saving, so Asia/Kolkata is always five and a half hours ahead of UTC.
const INDIA_OFFSET = "+05:30";

/** The moment an event starts, the same instant in every visitor's time zone. */
export const eventInstant = (event: WeddingEvent) =>
  new Date(`${event.date}T${event.start}:00${INDIA_OFFSET}`);

const events = wedding.functions.events;

/** The functions on the wedding date itself (the last day on the card). */
export const weddingDayEvents = events.filter((event) => event.date === events[events.length - 1].date);

/** The countdown runs to the last function (Marriage). */
export const countdownTarget = eventInstant(events[events.length - 1]);

/** 20261212T120000Z */
export const utcStamp = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, "");
