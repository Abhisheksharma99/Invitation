import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TIME_ZONE, wedding } from "../content/wedding";

// Section 2 of HANDOVER.md is the source of truth. This test reads it and
// compares it, string for string, with content/wedding.ts.

const handover = readFileSync(path.resolve(__dirname, "../HANDOVER.md"), "utf8");
const start = handover.indexOf("## 2. Invitation content");
const end = handover.indexOf("## 3. Assets supplied");
const section = handover.slice(start, end);

/** Every `quoted` string in section 2, in document order (the first three are the branch note). */
const quoted = [...section.matchAll(/`([^`]+)`/g)].map((m) => m[1]);

/** The functions table rows as [function, date, time]. */
const rows = section
  .split("\n")
  .filter((line) => line.startsWith("|"))
  .slice(2)
  .map((line) =>
    line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim()),
  );

const w = wedding;
const events = w.functions.events;
const ordinal = (n: number) =>
  n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
const part = (at: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: TIME_ZONE, ...options }).format(at);

describe("content/wedding.ts matches HANDOVER.md section 2", () => {
  it("finds section 2", () => {
    expect(start).toBeGreaterThan(-1);
    expect(end).toBeGreaterThan(start);
    expect(quoted.length).toBeGreaterThan(0);
  });

  it("has every quoted string, exactly and in order", () => {
    expect([
      "bride-side",
      "CLAUDE.md",
      "main",
      w.invocation.salutation,
      ...w.invocation.shlok,
      w.invocation.title,
      w.groom.name,
      w.groom.lineage,
      w.groom.address,
      w.bride.with,
      w.bride.name,
      w.bride.lineage,
      w.bride.address,
      w.couple.line,
      w.couple.date,
      w.functions.om,
      w.functions.title,
      w.venue.label,
      w.venue.name,
      w.venue.address,
      w.closing.rsvp,
      w.closing.phones,
      w.monogram,
    ]).toEqual(quoted);
  });

  it("has the functions table, exactly and in order", () => {
    expect(events.map((e) => [e.name, e.day, e.time])).toEqual(rows);
    expect(rows).toHaveLength(5);
  });

  it("holds no text that is not on the card", () => {
    const structural = new Set<string>([TIME_ZONE, ...events.flatMap((e) => [e.date, e.start])]);
    const leaves: string[] = [];
    const walk = (value: unknown) => {
      if (typeof value === "string") leaves.push(value);
      else if (value && typeof value === "object") Object.values(value).forEach(walk);
    };
    walk(w);
    const allowed = new Set([...quoted, ...rows.flat()]);
    expect(leaves.filter((s) => !allowed.has(s) && !structural.has(s))).toEqual([]);
  });

  it("states the time zone the handover states", () => {
    expect(section).toContain(`(${TIME_ZONE})`);
  });

  it("keeps each function's structured date and time in step with its printed text", () => {
    for (const e of events) {
      const at = new Date(`${e.date}T${e.start}:00+05:30`);
      const day = `${part(at, { month: "long" })} ${ordinal(Number(part(at, { day: "numeric" })))}, ${part(at, { year: "numeric" })}`;
      const [hour, minute] = e.start.split(":").map(Number);
      expect(minute).toBe(0); // the card gives whole hours
      const time = `at ${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}`;
      expect(day).toBe(e.day);
      expect(time).toBe(e.time);
    }
  });

  it("puts the Marriage, last, on the wedding date", () => {
    const last = events[events.length - 1];
    const at = new Date(`${last.date}T${last.start}:00+05:30`);
    expect(last.name).toBe("Marriage");
    expect(
      `${part(at, { weekday: "long" })}, ${ordinal(Number(part(at, { day: "numeric" })))} ${part(at, { month: "long" })} ${part(at, { year: "numeric" })}`,
    ).toBe(w.couple.date);
  });
});
