"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

import { profile } from "@/data/profile";

const MARQUEE_PHRASE = "TRINAB SHAN S —";
const PHRASE_REPEATS = [0, 1, 2, 3] as const;

function MarqueeTrack() {
  return (
    <div className="hero-marquee__track" data-marquee-track>
      {[0, 1].map((groupIndex) => (
        <div className="hero-marquee__group" key={groupIndex}>
          {PHRASE_REPEATS.map((itemIndex) => (
            <span key={itemIndex}>{MARQUEE_PHRASE}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function HeroMarquee() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootElement = root.current;
    if (!rootElement) return;

    const tracks = gsap.utils.toArray<HTMLElement>("[data-marquee-track]", rootElement);
    if (tracks.length !== 2) return;

    const context = gsap.context(() => undefined, rootElement);
    const media = gsap.matchMedia(rootElement);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const motion = gsap.to(tracks, {
        xPercent: -50,
        duration: 58,
        ease: "none",
        repeat: -1,
      });

      const setTimeScale = gsap.quickTo(motion, "timeScale", {
        duration: 0.75,
        ease: "power2.out",
      });

      let lastScrollY = window.scrollY;
      let resetCall: gsap.core.Tween | undefined;

      const handleScroll = () => {
        const currentScrollY = window.scrollY;
        const scrollDelta = Math.abs(currentScrollY - lastScrollY);
        lastScrollY = currentScrollY;
        setTimeScale(gsap.utils.clamp(1, 1.18, 1 + scrollDelta / 260));
        resetCall?.kill();
        resetCall = gsap.delayedCall(0.16, () => setTimeScale(1));
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", handleScroll);
        resetCall?.kill();
        motion.kill();
        setTimeScale.tween.kill();
      };
    });

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <div
      ref={root}
      className="hero-marquee-system"
      aria-hidden="true"
      style={{ "--portrait-mask": `url("${profile.portrait}")` } as React.CSSProperties}
    >
      <div className="hero-marquee hero-marquee--background">
        <MarqueeTrack />
      </div>
      <div className="hero-marquee__portrait-mask">
        <div className="hero-marquee hero-marquee--foreground">
          <MarqueeTrack />
        </div>
      </div>
    </div>
  );
}
