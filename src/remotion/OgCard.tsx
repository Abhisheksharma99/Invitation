import { AbsoluteFill } from "remotion";
import { wedding } from "@content/wedding";
import { JaalBackground } from "@/components/ornaments/JaalBackground";
import { Mandala } from "@/components/ornaments/Mandala";

/** 1200 x 630 still for link previews: monogram, the couple's line, the date. */
export function OgCard() {
  return (
    <AbsoluteFill
      className="font-serif text-ink"
      style={{ background: "radial-gradient(ellipse 70% 90% at 28% 50%, var(--paper-raised), var(--paper) 80%)" }}
    >
      <JaalBackground opacity={0.1} cell={90} />
      <div style={{ position: "absolute", inset: 22, border: "3px solid var(--gold)" }} />
      <div style={{ position: "absolute", inset: 34, border: "1.5px solid var(--brass)" }} />
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "0 80px", gap: 56 }}>
        <div style={{ width: 400, flexShrink: 0 }}>
          <Mandala className="w-full">
            <span
              className="font-display text-gold-deep"
              style={{ fontSize: 62, lineHeight: 1, background: "var(--paper)", borderRadius: "50%", padding: "30px 24px" }}
            >
              {wedding.monogram}
            </span>
          </Mandala>
        </div>
        <div style={{ flex: 1, textAlign: "center" }}>
          <div className="font-display text-gold-deep" style={{ fontSize: 66, lineHeight: 1.25 }}>
            {wedding.couple.line}
          </div>
          <div style={{ width: 300, height: 2, background: "var(--gold)", margin: "22px auto" }} />
          <div className="font-bold" style={{ fontSize: 46 }}>
            {wedding.couple.date}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
