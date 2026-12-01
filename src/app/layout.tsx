import type { Metadata, Viewport } from "next";
import { Cinzel_Decorative, Cormorant_Garamond, Tiro_Devanagari_Hindi } from "next/font/google";
import { wedding } from "@content/wedding";
import { GATE_BOOT_SCRIPT } from "@/lib/gate";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

// names and headings: carved capitals, as on the functions card
const display = Cinzel_Decorative({
  variable: "--font-cinzel-decorative",
  weight: "700",
  subsets: ["latin"],
  display: "swap",
});

const serif = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
});

const devanagari = Tiro_Devanagari_Hindi({
  variable: "--font-tiro-devanagari",
  weight: "400",
  subsets: ["devanagari"],
  display: "swap",
});

// Link previews need an absolute address. On Vercel it is known at build time;
// anywhere else set NEXT_PUBLIC_SITE_URL.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = wedding.couple.line;
const description = `${wedding.couple.line}, ${wedding.couple.date}`;
const preview = { url: "/og.jpg", width: 1200, height: 630, alt: description };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  // a private family invitation: keep it out of search engines
  robots: { index: false, follow: false },
  openGraph: { type: "website", title, description, images: [preview] },
  twitter: { card: "summary_large_image", title, description, images: [preview] },
};

export const viewport: Viewport = {
  themeColor: "#fffaf0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning // the boot script below may add data-gate before hydration
      className={`${display.variable} ${serif.variable} ${devanagari.variable} antialiased`}
    >
      <body>
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: GATE_BOOT_SCRIPT }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
