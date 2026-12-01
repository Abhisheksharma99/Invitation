import type { CSSProperties } from "react";
import { Still } from "remotion";
import { loadFont as loadDisplay } from "@remotion/google-fonts/CinzelDecorative";
import { loadFont as loadSerif } from "@remotion/google-fonts/CormorantGaramond";
import "../app/globals.css";
import { OgCard } from "./OgCard";

// Entry for the Remotion CLI and Studio only: it draws the link-preview card.
// On the website the same components take their fonts from next/font; here the
// fonts are loaded for the renderer and given the same variable names.
const fonts = {
  "--font-cinzel-decorative": loadDisplay("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily,
  "--font-cormorant": loadSerif("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily,
} as CSSProperties;

const OgStill = () => (
  <div style={{ ...fonts, position: "absolute", inset: 0 }}>
    <OgCard />
  </div>
);

export function RemotionRoot() {
  return <Still id="OgCard" component={OgStill} width={1200} height={630} />;
}
