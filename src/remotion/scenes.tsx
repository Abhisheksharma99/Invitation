import type { CSSProperties } from "react";
import { AbsoluteFill, random } from "remotion";
import { Arch } from "@/components/ornaments/Arch";
import { FloralCorner } from "@/components/ornaments/FloralCorner";
import { Ganesha } from "@/components/ornaments/Ganesha";
import { HangingLantern } from "@/components/ornaments/HangingLantern";
import { Mandala } from "@/components/ornaments/Mandala";
import { FilmDiya, FilmPortrait, Rise, Say, ramp, useSeconds } from "./parts";
import { FILM } from "./schedule";

// The five scenes. Each mirrors its section of the site: same words, same
// ornaments, same order of events. Sizes are in pixels of a 1080 x 1920 frame.

const column: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  padding: "0 96px",
};
const DISPLAY = "font-display text-gold-deep";
const BOLD = "font-bold";
const CAPS: CSSProperties = { textTransform: "uppercase", letterSpacing: "0.08em", fontVariantNumeric: "lining-nums" };

/** A gold rule with a diamond at its middle, drawn out from the centre. */
function Rule({ at, width = 420, style }: { at: number; width?: number; style?: CSSProperties }) {
  const k = ramp(useSeconds(), at, 0.8);
  return (
    <svg viewBox="0 0 240 14" style={{ width, flexShrink: 0, opacity: k, scale: `${k} 1`, ...style }}>
      <path d="M0 7H98M142 7H240" stroke="var(--gold)" strokeWidth="1.4" />
      <path d="M120 0L130 7L120 14L110 7Z" fill="var(--gold)" />
      <path d="M102 7L106 4L110 7L106 10ZM130 7L134 4L138 7L134 10Z" fill="var(--gold-deep)" />
    </svg>
  );
}

/** Two lanterns let down from the top edge, swaying slowly. */
export function Lanterns({ at = 0, drops = [330, 220], size = 104 }: { at?: number; drops?: [number, number]; size?: number }) {
  const t = useSeconds();
  const down = ramp(t, at, 1.6);
  return (
    <>
      {drops.map((drop, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 0,
            [i ? "right" : "left"]: 78,
            width: size,
            transformOrigin: "50% 0",
            translate: `0 ${(down - 1) * 100}%`,
            rotate: `${Math.sin(t * 0.95 + i * 2) * 2.2}deg`,
          }}
        >
          <HangingLantern drop={drop} className="block h-auto w-full" />
        </div>
      ))}
    </>
  );
}

/** The garden growing up from the foot of the frame. */
export function Garden({ at = 0, width = 400 }: { at?: number; width?: number }) {
  const k = ramp(useSeconds(), at, 1.6);
  const grow = 0.86 + 0.14 * k;
  return (
    <div style={{ position: "absolute", left: 50, right: 50, bottom: 50, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
      <div style={{ width, opacity: k, scale: String(grow), transformOrigin: "50% 100%" }}>
        <FloralCorner className="block h-auto w-full" />
      </div>
      {/* the same corner, mirrored */}
      <div style={{ width, opacity: k, scale: `${-grow} ${grow}`, transformOrigin: "50% 100%" }}>
        <FloralCorner className="block h-auto w-full" />
      </div>
    </div>
  );
}

function Lamps({ from }: { from: number }) {
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 120, display: "flex", justifyContent: "center", gap: 56 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <FilmDiya key={i} litAt={from + i * 0.28} size={120} />
      ))}
    </div>
  );
}

export function InvocationScene() {
  const t = useSeconds();
  const s = FILM.invocation;
  return (
    <AbsoluteFill style={{ ...column, paddingTop: 130 }}>
      <Rise at={0} distance={0} style={{ width: 580 }}>
        <Arch className="w-full">
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", paddingTop: "24%" }}>
            <div style={{ position: "relative", width: "92%" }}>
              <Mandala rotation={t * 5} className="w-full opacity-45" />
              <Ganesha drawn={ramp(t, 0.2, 2.6)} className="absolute inset-0 m-auto w-[72%]" />
            </div>
          </div>
        </Arch>
      </Rise>
      <div style={{ marginTop: 60, display: "flex", flexDirection: "column", gap: 14 }}>
        <Say line={s.salutation} className="font-deva text-gold-deep" style={{ fontSize: 78 }} />
        {s.shlok.map((line) => (
          <Say key={line.text} line={line} className="font-deva" style={{ fontSize: 52, lineHeight: 1.35 }} />
        ))}
        <Say line={s.title} className={DISPLAY} style={{ fontSize: 64, lineHeight: 1.3, marginTop: 22, whiteSpace: "nowrap" }} />
      </div>
      <Lamps from={3.2} />
    </AbsoluteFill>
  );
}

// the varmala, in % of the row of arches (the same curve as on the website)
const garlandPoint = (t: number) => ({
  x: (1 - t) ** 2 * 23 + 2 * (1 - t) * t * 50 + t ** 2 * 77,
  y: (1 - t) ** 2 * 8 + 2 * (1 - t) * t * 58 + t ** 2 * 8,
});
const BLOOMS = Array.from({ length: 15 }, (_, i) => ({ ...garlandPoint(i / 14), alt: i % 2 === 1, big: i === 7 }));
const GLINTS = [
  [-7, 30, 34], [105, 24, 28], [4, 8, 22], [97, 52, 26], [-5, 68, 22],
];

/** One arch of the couple scene: glow, portrait out of shadow, its cover, glints. */
function FilmJharokha({ who, from }: { who: "groom" | "bride"; from: number }) {
  const t = useSeconds();
  const open = ramp(t, from, 1.5);
  return (
    <div style={{ position: "relative", width: "46%" }}>
      <div
        style={{
          position: "absolute",
          inset: "-18%",
          opacity: 0.7 * ramp(t, from + 0.1, 1.2),
          background: "radial-gradient(ellipse at 50% 55%, color-mix(in oklab, var(--glow) 55%, transparent), transparent 68%)",
        }}
      />
      <FilmPortrait who={who} style={{ width: "100%" }} zoom={1.18 - 0.18 * ramp(t, from, 2)}>
        <div style={{ position: "absolute", inset: 0, background: "var(--paper)", opacity: 0.8 * (1 - ramp(t, from + 0.3, 1.4)) }} />
        <div style={{ position: "absolute", inset: 0, perspective: 700 }}>
          {who === "groom" ? (
            <>
              <div className="portrait-door" style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: "50%", transformOrigin: "0 50%", backfaceVisibility: "hidden", transform: `rotateY(${-112 * open}deg)` }} />
              <div className="portrait-door" style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: "50%", transformOrigin: "100% 50%", backfaceVisibility: "hidden", transform: `rotateY(${112 * open}deg)` }} />
            </>
          ) : (
            <>
              <div className="portrait-veil-sheer" style={{ position: "absolute", inset: 0, transformOrigin: "50% 0", transform: `translateY(${-108 * ramp(t, from + 0.35, 1.4)}%) rotateX(${24 * open}deg)` }} />
              <div className="portrait-veil" style={{ position: "absolute", inset: 0, transformOrigin: "50% 0", transform: `translateY(${-108 * open}%) rotateX(${38 * open}deg)` }} />
            </>
          )}
        </div>
      </FilmPortrait>
      {GLINTS.map(([left, top, size], i) => {
        const k = ramp(t, from + 1.4 + i * 0.12, 0.45);
        return (
          <svg key={i} viewBox="-10 -10 20 20" style={{ position: "absolute", left: `${left}%`, top: `${top}%`, width: size, opacity: k, scale: String(k), rotate: `${(1 - k) * -90}deg` }}>
            <path d="M0 -10L2 -2L10 0L2 2L0 10L-2 2L-10 0L-2 -2Z" fill="var(--gold-deep)" />
          </svg>
        );
      })}
    </div>
  );
}

// fireworks: when (s), where (px), which of the three colours
const BURSTS = [
  [11.0, 250, 330, 0], [11.4, 820, 260, 1], [11.9, 540, 190, 2], [12.5, 180, 620, 1], [12.9, 900, 560, 0], [13.6, 560, 380, 2], [14.2, 300, 240, 0],
];
const SPARK_COLOURS = ["var(--gold)", "var(--rose)", "var(--leaf-light)"];

function FilmFireworks() {
  const t = useSeconds();
  return (
    <AbsoluteFill>
      {BURSTS.flatMap(([at, x, y, colour], b) => {
        const age = t - at;
        if (age < 0 || age > 1.9) return [];
        return Array.from({ length: 40 }, (_, i) => {
          const angle = (i / 40) * Math.PI * 2 + random(`a${b}-${i}`) * 0.2;
          const reach = (230 + random(`r${b}-${i}`) * 150) * (1 - Math.exp(-2.4 * age));
          const fade = 1 - age / 1.9;
          return (
            <div
              key={`${b}-${i}`}
              style={{
                position: "absolute",
                left: x + Math.cos(angle) * reach,
                top: y + Math.sin(angle) * reach + 55 * age * age,
                width: 22 * fade + 4,
                height: 5,
                borderRadius: 3,
                background: random(`c${b}-${i}`) < 0.75 ? SPARK_COLOURS[colour] : SPARK_COLOURS[2],
                opacity: fade,
                rotate: `${angle}rad`,
              }}
            />
          );
        });
      })}
    </AbsoluteFill>
  );
}

export function MeetingScene() {
  const t = useSeconds();
  const s = FILM.meeting;
  const strung = ramp(t, 9.2, 1.5);
  const lines: CSSProperties = { fontSize: 44, lineHeight: 1.3, maxWidth: 880 };
  return (
    <AbsoluteFill style={{ ...column, paddingTop: 170 }}>
      <div style={{ position: "relative", width: 900, display: "flex", justifyContent: "space-between" }}>
        <FilmJharokha who="groom" from={0.3} />
        <FilmJharokha who="bride" from={5.3} />
        {/* the varmala */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }} viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          <path d="M23 8Q50 58 77 8" stroke="var(--brass)" strokeWidth="0.6" pathLength="1" strokeDasharray="1 1.2" strokeDashoffset={1.1 * (1 - strung)} />
        </svg>
        {BLOOMS.map((bloom, i) => {
          const k = ramp(t, 9.4 + i * 0.09, 0.35);
          return (
            <span
              key={i}
              className={`garland-bloom ${bloom.alt ? "bg-glow" : "bg-blush"}`}
              style={{ position: "absolute", borderRadius: "50%", left: `${bloom.x}%`, top: `${bloom.y}%`, width: bloom.big ? "7.5%" : "5.2%", opacity: k, scale: String(k) }}
            />
          );
        })}
        <div style={{ position: "absolute", left: "50%", top: `${garlandPoint(0.5).y + 3}%`, translate: "-50% 0", display: "flex", gap: 8, opacity: ramp(t, 10.6, 0.5) }}>
          {[44, 68, 44].map((height, n) => (
            <span key={n} className="garland-tassel" style={{ height, width: 9 }} />
          ))}
        </div>
      </div>

      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Say line={s.groomName} className={DISPLAY} style={{ fontSize: 96, lineHeight: 1.3 }} />
        <Say line={s.groomLineage} style={lines} />
        <Say line={s.groomAddress} className="text-ink-soft" style={lines} />
        <Say line={s.with} className="text-gold-deep" style={{ fontSize: 46, lineHeight: 1, marginTop: 22 }} />
        <Say line={s.brideName} className={DISPLAY} style={{ fontSize: 96, lineHeight: 1.3 }} />
        <Say line={s.brideLineage} style={lines} />
        <Say line={s.brideAddress} className="text-ink-soft" style={lines} />
        <Say line={s.couple} className={DISPLAY} style={{ fontSize: 58, lineHeight: 1.3, marginTop: 50, whiteSpace: "nowrap" }} />
        <Say line={s.date} className={BOLD} style={{ fontSize: 54 }} />
      </div>
      <FilmFireworks />
    </AbsoluteFill>
  );
}

/** The functions, one under the other. */
export function FunctionsScene() {
  const s = FILM.functions;
  return (
    <AbsoluteFill style={{ ...column, paddingTop: 120 }}>
      <Lanterns drops={[360, 240]} />
      <Garden at={0.6} width={380} />
      <Say line={s.om} className="font-deva text-gold" style={{ fontSize: 104, lineHeight: 1 }} />
      <Say line={s.title} className={DISPLAY} style={{ fontSize: 68, lineHeight: 1.2, marginTop: 18, maxWidth: 640 }} />
      <Rule at={0.9} style={{ marginTop: 26 }} />
      <div style={{ marginTop: 34, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        {s.events.map((event, i) => (
          <div key={event.name.text} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            {i > 0 && <Rule at={event.name.at - 0.3} width={340} style={{ marginBottom: 26 }} />}
            <Say line={event.name} className={DISPLAY} style={{ fontSize: 66, lineHeight: 1.15 }} />
            <Say line={event.day} className={BOLD} style={{ ...CAPS, fontSize: 38, lineHeight: 1.3 }} />
            <Say line={event.time} className={`${BOLD} text-gold-deep`} style={{ ...CAPS, fontSize: 38, lineHeight: 1.3 }} />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
}

/** The venue's three lines. */
export function VenueLines() {
  const s = FILM.venue;
  return (
    <>
      <Say line={s.label} className={`${BOLD} text-gold-deep`} style={{ fontSize: 54, letterSpacing: "0.35em" }} />
      <Say line={s.name} className={DISPLAY} style={{ fontSize: 84, lineHeight: 1.2, marginTop: 22 }} />
      <Say line={s.address} style={{ fontSize: 62, marginTop: 14 }} />
    </>
  );
}

export function VenueScene() {
  const t = useSeconds();
  return (
    <AbsoluteFill style={{ ...column, paddingTop: 560 }}>
      <Lanterns drops={[300, 190]} size={120} />
      <Garden at={0.4} width={430} />
      <div style={{ width: 360, opacity: 0.5 * ramp(t, 0, 1.2), marginBottom: 50 }}>
        <Mandala rotation={t * 4} className="w-full" />
      </div>
      <VenueLines />
      <Rule at={1.5} style={{ marginTop: 44 }} />
    </AbsoluteFill>
  );
}

/** The monogram seal turning into its mandala. */
export function Seal({ size = 520 }: { size?: number }) {
  const t = useSeconds();
  const s = FILM.closing;
  const seal = ramp(t, s.monogram.at, s.monogram.settle);
  return (
    <div style={{ width: size, opacity: seal, scale: String(0.6 + 0.4 * seal), rotate: `${(1 - seal) * -160}deg` }}>
      <Mandala className="w-full">
        <span className={DISPLAY} style={{ fontSize: size * 0.135, rotate: `${(1 - seal) * 160}deg`, background: "var(--paper)", borderRadius: "50%", padding: `${size * 0.07}px ${size * 0.05}px`, lineHeight: 1, whiteSpace: "nowrap" }}>
          {s.monogram.text}
        </span>
      </Mandala>
    </div>
  );
}

/** R.S.V.P. and the number. */
export function RsvpLines() {
  const s = FILM.closing;
  return (
    <>
      <Say line={s.rsvp} className={`${BOLD} text-gold-deep`} style={{ fontSize: 60, letterSpacing: "0.2em" }} />
      <Say line={s.phones} className={BOLD} style={{ fontSize: 76, marginTop: 10, fontVariantNumeric: "lining-nums" }} />
    </>
  );
}

export function ClosingScene() {
  return (
    <AbsoluteFill style={{ ...column, paddingTop: 420 }}>
      <Lanterns drops={[230, 320]} />
      <Garden at={0.2} width={430} />
      <Seal />
      <Rule at={1.3} style={{ margin: "70px 0 56px" }} />
      <RsvpLines />
    </AbsoluteFill>
  );
}
