"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { wedding } from "@content/wedding";
import { FloralCorner } from "@/components/ornaments/FloralCorner";
import { HangingLantern } from "@/components/ornaments/HangingLantern";
import { JaalBackground } from "@/components/ornaments/JaalBackground";
import { Mandala } from "@/components/ornaments/Mandala";

const PHONES = wedding.closing.phones.match(/\d{10}/g) ?? [];

function shareLink() {
  const here = typeof window === "undefined" ? "" : ` ${window.location.origin}${window.location.pathname}`;
  return `https://wa.me/?text=${encodeURIComponent(`${wedding.couple.line}, ${wedding.couple.date}${here}`)}`;
}

/**
 * The last section: the monogram seal turns into its mandala under two
 * lanterns, then the R.S.V.P. number as a button to call, a button to pass the
 * invitation on, and the garden at the foot.
 */
export function Closing() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      ScrollTrigger.create({
        trigger: section,
        onToggle: (self) => section.toggleAttribute("data-live", self.isActive),
      });
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-seal]", {
          autoAlpha: 0,
          scale: 0.6,
          rotation: -170,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-seal]", start: "top 80%", once: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 20,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      data-section="closing"
      className="relative overflow-hidden px-5 pb-[clamp(13rem,58vw,22rem)] pt-[clamp(8rem,22svh,12rem)] text-center"
      style={{ background: "radial-gradient(ellipse 100% 45% at 50% 40%, var(--paper-raised), var(--paper) 85%)" }}
    >
      <JaalBackground opacity={0.07} />
      <div className="pointer-events-none absolute left-[8%] top-0 w-[clamp(2rem,9vw,3.5rem)] lg:left-[22%]">
        <HangingLantern drop={90} className="h-auto w-full" />
      </div>
      <div className="pointer-events-none absolute right-[8%] top-0 w-[clamp(2rem,9vw,3.5rem)] lg:right-[22%]">
        <HangingLantern drop={150} className="h-auto w-full" />
      </div>

      <div className="relative mx-auto flex max-w-xl flex-col items-center">
        <div data-seal className="w-[min(72vw,18rem)]">
          <Mandala turn={160} className="w-full">
            <span className="grid aspect-square w-[52%] place-items-center whitespace-nowrap rounded-full bg-paper font-display text-[clamp(1.5rem,6.6vw,2.1rem)] leading-none text-gold-deep">
              {wedding.monogram}
            </span>
          </Mandala>
        </div>

        <p data-rise className="mt-[clamp(1.5rem,5svh,3rem)] text-xl font-bold tracking-[0.25em] text-gold-deep">{wedding.closing.rsvp}</p>
        <p data-rise className="mt-1 text-[clamp(1.2rem,5.2vw,1.5rem)] lining-nums">{wedding.closing.phones}</p>
        <div data-rise className="mt-4 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
          {PHONES.map((number) => (
            <a
              key={number}
              href={`tel:+91${number}`}
              aria-label={`Call ${number}`}
              className="flex items-center justify-center gap-3 rounded-full bg-leaf-deep px-8 py-3.5 text-[clamp(1.5rem,6.4vw,1.9rem)] font-bold lining-nums tabular-nums tracking-wide text-paper-raised"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor" aria-hidden="true">
                <path d="M6.6 2.5L9.7 2.9L11 7.7L8.8 9.5C9.9 11.9 12.1 14.1 14.5 15.2L16.3 13L21.1 14.3L21.5 17.4C21.6 19.6 19.6 21.5 17.4 21.5C9.2 21.5 2.5 14.8 2.5 6.6C2.5 4.4 4.4 2.4 6.6 2.5Z" />
              </svg>
              {number}
            </a>
          ))}
        </div>

        <a
          data-rise
          href={shareLink()}
          onClick={(event) => {
            event.currentTarget.href = shareLink(); // now with this page's address
          }}
          target="_blank"
          rel="noopener noreferrer"
          suppressHydrationWarning
          className="mt-6 rounded-full border border-gold bg-paper px-7 py-3 text-xl font-bold"
        >
          Share on WhatsApp
        </a>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between">
        <FloralCorner className="h-auto w-[52%] max-w-[22rem]" />
        <FloralCorner className="h-auto w-[52%] max-w-[22rem] -scale-x-100" />
      </div>
    </section>
  );
}
