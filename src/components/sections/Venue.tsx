"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { wedding } from "@content/wedding";
import { DIRECTIONS_URL, MAP_EMBED_URL } from "@/lib/venue";
import { JaalBackground } from "@/components/ornaments/JaalBackground";
import { HangingLantern } from "@/components/ornaments/HangingLantern";

/** The map is a third-party frame, so it is not requested until the guest is nearly there. */
function LazyMap() {
  const frame = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          watcher.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  return (
    <div
      ref={frame}
      className="relative aspect-[4/5] w-[min(100%,24rem)] overflow-hidden rounded-t-[50%_32%] border-2 border-gold bg-paper-panel p-1.5"
    >
      <div className="h-full w-full overflow-hidden rounded-t-[50%_32%] border border-gold-deep/60">
        {near && (
          <iframe
            src={MAP_EMBED_URL}
            title={`Map: ${wedding.venue.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        )}
      </div>
    </div>
  );
}

/**
 * The venue under two lanterns: its name and address, an arch-framed map that
 * loads only when the guest is near it, and a button for directions.
 */
export function Venue() {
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
        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 22,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      data-section="venue"
      className="relative overflow-hidden px-5 pb-[clamp(4rem,12svh,7rem)] pt-[clamp(7rem,20svh,11rem)] text-center"
      style={{ background: "radial-gradient(ellipse 90% 40% at 50% 22%, var(--paper-raised), var(--paper) 80%)" }}
    >
      <JaalBackground opacity={0.07} />
      <div className="pointer-events-none absolute left-[6%] top-0 w-[clamp(2.1rem,9.5vw,3.5rem)] lg:left-[20%]">
        <HangingLantern drop={70} className="h-auto w-full" />
      </div>
      <div className="pointer-events-none absolute right-[6%] top-0 w-[clamp(2.1rem,9.5vw,3.5rem)] lg:right-[20%]">
        <HangingLantern drop={130} className="h-auto w-full" />
      </div>

      <div className="relative mx-auto flex max-w-2xl flex-col items-center">
        <p data-rise className="text-xl font-bold tracking-[0.35em] text-gold-deep">{wedding.venue.label}</p>
        <h2 data-rise className="mt-2 text-balance font-display text-[clamp(1.7rem,7.4vw,3.25rem)] leading-tight text-gold-deep">
          {wedding.venue.name}
        </h2>
        <p data-rise className="mt-1 text-[clamp(1.3rem,5.6vw,1.9rem)]">{wedding.venue.address}</p>

        <div className="mt-[clamp(2rem,6svh,3.5rem)] flex w-full flex-col items-center gap-6">
          <LazyMap />
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-leaf-deep px-8 py-3 text-xl font-bold text-paper-raised"
          >
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
