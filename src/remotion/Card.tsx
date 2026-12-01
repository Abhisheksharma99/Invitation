import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { wedding } from "@content/wedding";
import { dhruviLines } from "@/lib/dhruvi";
import { weddingDays } from "@/lib/events";
import { MOMENTS } from "@/components/moments";
import { Arch } from "@/components/ornaments/Arch";
import { Ganesha } from "@/components/ornaments/Ganesha";
import { Mandala } from "@/components/ornaments/Mandala";
import { Palace } from "@/components/ornaments/Palace";
import { Toran } from "@/components/ornaments/Toran";
import { FilmDiya, FilmMotif, Ground } from "./parts";
import { MeetingScene } from "./scenes";

// The invitation as a four-page PDF card for WhatsApp (npm run card). Each page
// is a phone-shaped still, laid out like the film's scenes in their finished pose.

const w = wedding;
const column: CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "0 96px" };
const SCRIPT = "font-script text-gold-pale";
const rule: CSSProperties = { width: 420, height: 3, background: "var(--gold)", flexShrink: 0 };

/** Shown as it stands long after every animation in the borrowed pieces has finished. */
function Page({ children }: { children: ReactNode }) {
  return (
    <Sequence from={-600}>
      <AbsoluteFill className="film font-serif font-medium text-ivory">
        <Ground />
        {children}
      </AbsoluteFill>
    </Sequence>
  );
}

function InvitationPage() {
  return (
    <Page>
      <AbsoluteFill style={{ ...column, paddingTop: 100 }}>
        <div style={{ width: 380 }}>
          <Arch className="w-full">
            <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", paddingTop: "24%" }}>
              <div style={{ position: "relative", width: "92%" }}>
                <Mandala className="w-full opacity-45" />
                <Ganesha drawn={1} className="absolute inset-0 m-auto w-[72%]" />
              </div>
            </div>
          </Arch>
        </div>
        <div lang="sa" className="font-deva text-gold-pale" style={{ fontSize: 68, marginTop: 36 }}>
          {w.invocation.salutation}
        </div>
        {w.invocation.shlok.map((text) => (
          <div key={text} lang="sa" className="font-deva" style={{ fontSize: 46, lineHeight: 1.4 }}>
            {text}
          </div>
        ))}
        <div className={SCRIPT} style={{ fontSize: 112, lineHeight: 1.3, marginTop: 12, whiteSpace: "nowrap" }}>
          {w.invocation.title}
        </div>
        <div style={{ ...rule, margin: "34px 0 40px" }} />
        <div className="font-bold text-gold-pale" style={{ fontSize: 72, lineHeight: 1.15 }}>
          {w.hosts.names}
        </div>
        <div style={{ fontSize: 50, lineHeight: 1.32, marginTop: 26, maxWidth: 820 }}>{w.hosts.invitation}</div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 90, display: "flex", justifyContent: "center", gap: 56 }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <FilmDiya key={i} litAt={i * 0.28} size={104} />
          ))}
        </div>
      </AbsoluteFill>
    </Page>
  );
}

function CouplePage() {
  return (
    <Page>
      <MeetingScene />
    </Page>
  );
}

function MomentsPage() {
  return (
    <Page>
      <AbsoluteFill style={{ ...column, paddingTop: 100 }}>
        <div className={SCRIPT} style={{ fontSize: 124, lineHeight: 1.2 }}>
          {w.goldenMoments.title}
        </div>
        <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 24 }}>
          {weddingDays.map((day, index) => (
            <div
              key={day.date}
              className="border-2 border-gold bg-wine-panel"
              style={{ position: "relative", overflow: "hidden", width: 888, height: 350, display: "flex", alignItems: "center", gap: 36, padding: "0 40px", borderRadius: 28 }}
            >
              <div style={{ position: "absolute", inset: 0, background: MOMENTS[index].light }} />
              <div style={{ position: "relative", flexShrink: 0 }}>
                <FilmMotif index={index} p={1} width={300} />
              </div>
              <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                <div className="font-bold text-gold-pale" style={{ fontSize: 38 }}>
                  {day.day}
                </div>
                {day.events.map((event) => (
                  <div key={event.name}>
                    <div className="font-bold" style={{ fontSize: 58, lineHeight: 1.1 }}>
                      {event.name}
                    </div>
                    <div className="text-gold" style={{ fontSize: 46, lineHeight: 1.2 }}>
                      {event.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </Page>
  );
}

function VenuePage() {
  const c = w.closing;
  return (
    <Page>
      <div style={{ position: "absolute", top: 50, left: 50, right: 50 }}>
        <Toran swags={5} sway={false} />
      </div>
      <AbsoluteFill style={{ ...column, paddingTop: 290 }}>
        <div style={{ width: 520 }}>
          <Palace className="block h-auto w-full" />
        </div>
        <div className="font-bold text-gold" style={{ fontSize: 46, letterSpacing: "0.35em", marginTop: 36 }}>
          {w.venue.label}
        </div>
        <div className="font-bold text-gold-pale" style={{ fontSize: 80, lineHeight: 1.15, whiteSpace: "nowrap" }}>
          {w.venue.name}
        </div>
        <div style={{ fontSize: 54 }}>{w.venue.address}</div>
        <div style={{ ...rule, margin: "30px 0" }} />
        <div className="font-hand text-gold-pale" style={{ fontSize: 52, lineHeight: 1.35, whiteSpace: "nowrap" }}>
          {dhruviLines().map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
        <div style={{ fontSize: 46, lineHeight: 1.3, marginTop: 28, maxWidth: 800 }}>{c.compliments}</div>
        <div style={{ width: 230, marginTop: 24 }}>
          <Mandala className="w-full">
            <span className={SCRIPT} style={{ fontSize: 58, background: "var(--wine)", borderRadius: "50%", padding: "18px 16px", lineHeight: 1 }}>
              {w.monogram}
            </span>
          </Mandala>
        </div>
        <div className="font-bold text-gold" style={{ fontSize: 50, letterSpacing: "0.2em", marginTop: 20 }}>
          {c.rsvp}
        </div>
        <div className="font-bold" style={{ fontSize: 72, lineHeight: 1.15 }}>
          {c.family}
        </div>
        <div className="text-gold-pale" style={{ fontSize: 58 }}>
          {c.phones}
        </div>
      </AbsoluteFill>
    </Page>
  );
}

/** The card's pages, in order. */
export const CARD_PAGES = [InvitationPage, CouplePage, MomentsPage, VenuePage];
