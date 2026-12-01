import { Audio } from "@remotion/media";
import type { ReactNode } from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ClosingScene, HostsScene, InvocationScene, MeetingScene, MomentScene, VenueScene } from "./scenes";
import { Ground } from "./parts";
import { FILM, FPS } from "./schedule";

export type InvitationProps = {
  /** Soundtrack, as a path inside public/ (e.g. "audio/film.mp3"), or null for a silent film. */
  audio: string | null;
};

const frames = (seconds: number) => Math.round(seconds * FPS);

function Soundtrack({ src }: { src: string }) {
  const { durationInFrames, fps } = useVideoConfig();
  return (
    <Audio
      src={staticFile(src)}
      volume={(frame) =>
        interpolate(frame, [durationInFrames - 3 * fps, durationInFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />
  );
}

/** Seconds over which each scene dissolves into the next. */
const DISSOLVE = 0.6;

/** A scene that fades in over the one before it, and stays on past its own length to fade out under the next. */
function Dissolve({ length, first, last, children }: { length: number; first: boolean; last: boolean; children: ReactNode }) {
  const frame = useCurrentFrame();
  const fade = frames(DISSOLVE);
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const arriving = first ? 1 : interpolate(frame, [0, fade], [0, 1], clamp);
  const leaving = last ? 1 : interpolate(frame, [length, length + fade], [1, 0], clamp);
  return <AbsoluteFill style={{ opacity: Math.min(arriving, leaving) }}>{children}</AbsoluteFill>;
}

const SCENES = [
  { seconds: FILM.invocation.seconds, scene: <InvocationScene /> },
  { seconds: FILM.hosts.seconds, scene: <HostsScene /> },
  { seconds: FILM.meeting.seconds, scene: <MeetingScene /> },
  ...FILM.moments.map((moment, index) => ({ seconds: moment.seconds, scene: <MomentScene index={index} /> })),
  { seconds: FILM.venue.seconds, scene: <VenueScene /> },
  { seconds: FILM.closing.seconds, scene: <ClosingScene /> },
];

/** The invitation as a sixty-second film: nine scenes over one continuous ground. */
export function Invitation({ audio }: InvitationProps) {
  return (
    <AbsoluteFill className="film font-serif font-medium text-ivory">
      <Ground />
      {SCENES.map(({ seconds, scene }, index) => {
        const from = frames(SCENES.slice(0, index).reduce((sum, earlier) => sum + earlier.seconds, 0));
        const length = frames(seconds);
        const last = index === SCENES.length - 1;
        return (
          <Sequence key={index} from={from} durationInFrames={last ? length : length + frames(DISSOLVE)}>
            <Dissolve length={length} first={index === 0} last={last}>
              {scene}
            </Dissolve>
          </Sequence>
        );
      })}
      {audio && <Soundtrack src={audio} />}
    </AbsoluteFill>
  );
}
