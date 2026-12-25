import { CodeXml, ContactRound, Mail } from "lucide-react";
import Image from "next/image";

import { HeroMarquee } from "@/components/animations/HeroMarquee";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="p1-hero" aria-labelledby="hero-statement">
      <div className="p1-hero__stage">
        <div className="p1-hero__pedestal" aria-hidden="true" />

        <div className="p1-hero__name-slot">
          <HeroMarquee />
        </div>

        <div className="p1-hero__portrait-frame">
          <Image
            className="p1-hero__portrait"
            src={profile.portrait}
            alt="Portrait of Trinab Shan S"
            fill
            priority
            sizes="(max-width: 720px) 92vw, (max-width: 1050px) 70vw, 900px"
          />
          <div className="p1-hero__portrait-fade" aria-hidden="true" />
        </div>

        <nav className="p1-hero__social" aria-label="Social links">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
          >
            <ContactRound size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub (opens in a new tab)"
          >
            <CodeXml size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}>
            <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Email</span>
          </a>
        </nav>

        <div className="p1-hero__positioning">
          <span className="p1-hero__pos-label">
            <span className="p1-hero__pos-rule" aria-hidden="true" />
            AI/ML ENGINEERING × SECURE SYSTEMS
          </span>
          <h1 id="hero-statement" className="p1-hero__statement">
            &ldquo;{profile.positioning}&rdquo;
          </h1>
          <p className="p1-hero__supporting">{profile.description}</p>
        </div>
      </div>

      <TechMarquee />
    </section>
  );
}
