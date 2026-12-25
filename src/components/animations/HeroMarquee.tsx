"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function HeroMarquee() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootElement = rootRef.current;
    if (!rootElement) return;

    const nameLayers = gsap.utils.toArray<HTMLElement>("[data-hero-name-drift]", rootElement);
    if (nameLayers.length === 0) return;

    const media = gsap.matchMedia(rootElement);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const isMobile = window.matchMedia("(max-width: 720px)").matches;
      const driftVw = isMobile ? -2 : -4;

      const tween = gsap.to(nameLayers, {
        x: () => `${(window.innerWidth * driftVw) / 100}px`,
        ease: "none",
        scrollTrigger: {
          trigger: ".p1-hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      media.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="p1-hero-name-wrap" aria-hidden="true">
      <div className="p1-hero-name p1-hero-name--back" data-hero-name-drift>
        <span>TRINAB SHAN S</span>
      </div>
    </div>
  );
}
