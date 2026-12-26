import Image from "next/image";
import { CodeXml, ContactRound, Mail } from "lucide-react";

import { HeroMarquee } from "@/components/animations/HeroMarquee";
import { TechnologyTicker } from "@/components/sections/TechnologyTicker";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
      style={{ "--hero-portrait": `url("${profile.portrait}")` } as React.CSSProperties}
    >
      <div className="hero__stage">
        <HeroMarquee />

        <div className="hero__portrait-frame" aria-hidden="true">
          <Image
            className="hero__portrait"
            src={profile.portrait}
            alt=""
            fill
            priority
            sizes="(max-width: 720px) 145vw, (max-width: 1050px) 92vw, 1140px"
          />
        </div>

        <TechnologyTicker />
      </div>

      <div className="hero__bottom-rail">
        <nav className="hero-social" aria-label="Social links">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
          >
            <ContactRound size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub (opens in a new tab)"
          >
            <CodeXml size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}>
            <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>Email</span>
          </a>
        </nav>

        <h1 className="hero-title" id="hero-title">
          <span className="hero-title__role-top">AI/ML &amp; Secure Systems</span>
          <span className="hero-title__role-bottom">ENGINEER</span>
          <span className="hero-title__supporting">Building intelligent systems, secure infrastructure and software that solves real-world problems.</span>
        </h1>
      </div>
    </section>
  );
}
