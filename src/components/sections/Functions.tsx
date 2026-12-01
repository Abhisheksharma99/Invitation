"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { wedding } from "@content/wedding";
import { FloralCorner } from "@/components/ornaments/FloralCorner";
import { HangingLantern } from "@/components/ornaments/HangingLantern";
import { JaalBackground } from "@/components/ornaments/JaalBackground";
import { PetalField } from "@/components/ornaments/PetalField";

/** A gold rule with a diamond at its middle. */
function Rule({ className = "" }: { className?: string }) {
  return (
    <svg data-rule viewBox="0 0 240 14" className={className} aria-hidden="true">
      <path d="M0 7H98M142 7H240" stroke="var(--gold)" strokeWidth="1.4" />
      <path d="M120 0L130 7L120 14L110 7Z" fill="var(--gold)" />
      <path d="M102 7L106 4L110 7L106 10ZM130 7L134 4L138 7L134 10Z" fill="var(--gold-deep)" />
    </svg>
  );
}

/**
 * The functions and ceremonies, laid out as on the printed card: one under the
 * other between two hanging lanterns, with the garden growing up from the foot.
 * Each function rises into place once as it is reached, and then stays still.
 * Without motion (reduced motion or no JavaScript) everything is simply there.
 */
export function Functions() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      // the lanterns sway only while the section can be seen
      ScrollTrigger.create({
        trigger: section,
        onToggle: (self) => section.toggleAttribute("data-live", self.isActive),
      });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-lantern]", {
          yPercent: -100,
          duration: 2.2,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 24,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          });
        });
        gsap.utils.toArray<SVGElement>("[data-rule]").forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            autoAlpha: 0,
            duration: 1.2,
            ease: "power2.inOut",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
        gsap.from("[data-garden]", {
          autoAlpha: 0,
          scale: 0.86,
          duration: 1.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: { trigger: "[data-garden]", start: "top 95%", once: true },
        });
      });
    },
    { scope: root },
  );

  const { om, title, events } = wedding.functions;

  return (
    <section
      ref={root}
      data-section="functions"
      className="relative overflow-hidden px-5 pb-[clamp(13rem,58vw,22rem)] pt-[clamp(3.5rem,10svh,6rem)] text-center"
      style={{ background: "radial-gradient(ellipse 90% 45% at 50% 30%, var(--paper-raised), var(--paper) 80%)" }}
    >
      <JaalBackground opacity={0.07} />
      <PetalField petals={8} dust={18} />

      <div data-lantern className="pointer-events-none absolute left-[3%] top-0 w-[clamp(2.3rem,10.5vw,4rem)] lg:left-[14%]">
        <HangingLantern drop={300} className="h-auto w-full" />
      </div>
      <div data-lantern className="pointer-events-none absolute right-[3%] top-0 w-[clamp(2.3rem,10.5vw,4rem)] lg:right-[14%]">
        <HangingLantern drop={190} className="h-auto w-full" />
      </div>

      <div className="relative mx-auto flex max-w-[17.5rem] flex-col items-center sm:max-w-xl">
        <p data-rise lang="sa" className="font-deva text-[clamp(3rem,13vw,4.5rem)] leading-none text-gold">
          {om}
        </p>
        <h2 data-rise className="mt-3 text-balance font-display text-[clamp(1.7rem,7.4vw,3.75rem)] leading-[1.2] text-gold-deep">
          {title}
        </h2>
        <Rule className="mt-5 w-[min(100%,15rem)]" />

        <ol className="mt-[clamp(1.5rem,5svh,2.5rem)] flex flex-col items-center gap-[clamp(1.25rem,4svh,2rem)]">
          {events.map((event, i) => (
            <li key={event.name} className="flex flex-col items-center">
              {i > 0 && <Rule className="mb-[clamp(1.25rem,4svh,2rem)] w-[min(100%,13rem)]" />}
              <div data-rise className="flex flex-col items-center">
                <h3 className="font-display text-[clamp(2rem,9.4vw,3.25rem)] leading-tight text-gold-deep">{event.name}</h3>
                <p className="mt-1 text-[clamp(1.15rem,5.3vw,1.5rem)] font-bold uppercase lining-nums leading-snug tracking-[0.08em]">
                  {event.day}
                </p>
                <p className="text-[clamp(1.15rem,5.3vw,1.5rem)] font-bold uppercase lining-nums leading-snug tracking-[0.08em] text-gold-deep">
                  {event.time}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* the garden at the foot of the card */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between">
        <div data-garden className="w-[52%] max-w-[22rem] origin-bottom-left">
          <FloralCorner className="h-auto w-full" />
        </div>
        <div data-garden className="w-[52%] max-w-[22rem] origin-bottom-right">
          <FloralCorner className="h-auto w-full -scale-x-100" />
        </div>
      </div>
    </section>
  );
}
