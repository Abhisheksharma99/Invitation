import type { ReactNode } from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Ground } from "./parts";
import { FunctionsScene, Garden, InvocationScene, Lanterns, MeetingScene, RsvpLines, Seal, VenueLines } from "./scenes";

// The invitation as a four-page PDF card for WhatsApp (npm run card). Each page
// is a phone-shaped still: the film's scenes in their finished pose.

/** Shown as it stands long after every animation in the borrowed pieces has finished. */
function Page({ children }: { children: ReactNode }) {
  return (
    <Sequence from={-600}>
      <AbsoluteFill className="film font-serif font-medium text-ink">
        <Ground />
        {children}
      </AbsoluteFill>
    </Sequence>
  );
}

/** Venue, monogram and R.S.V.P. on one page. */
function LastPage() {
  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "330px 96px 0" }}>
      <Lanterns drops={[70, 20]} />
      <Garden width={400} />
      <VenueLines />
      <div style={{ margin: "70px 0 60px" }}>
        <Seal size={400} />
      </div>
      <RsvpLines />
    </AbsoluteFill>
  );
}

/** The card's pages, in order. */
export const CARD_PAGES = [InvocationScene, MeetingScene, FunctionsScene, LastPage].map((Scene) => {
  const CardPage = () => (
    <Page>
      <Scene />
    </Page>
  );
  return CardPage;
});
