"use client";

import { motion, useReducedMotion } from "motion/react";

import { profile } from "@/data/profile";

const FACTS = [
  { label: "Name", value: profile.name },
  { label: "Studying", value: profile.education.degree },
  { label: "College", value: `${profile.education.institution}, ${profile.location}` },
  { label: "Graduation", value: `Expected ${profile.education.graduation}` },
  { label: "Focus", value: "AI/ML Engineering, Backend Systems & Security" },
] as const;

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const itemMotion = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.05 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="about" className="p1-about" aria-labelledby="about-heading">
      <div className="p1-container p1-about__grid">
        <aside className="p1-about__left">
          <span className="p1-eyebrow p1-eyebrow--on-cream">02 · About</span>
          <h2 id="about-heading" className="p1-about__heading">
            <em>Beyond</em> the Code.
          </h2>

          <dl className="p1-about__facts" aria-label="Personal and academic summary">
            {FACTS.map((fact) => (
              <div className="p1-about__fact-row" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className="p1-about__story">
          <motion.p className="p1-about__lead" {...itemMotion(0)}>
            I was never particularly interested in technology just because it was something to
            learn. What fascinated me was the possibility of creating{" "}
            <em className="p1-about__highlight">something that did not exist before</em>.
          </motion.p>

          <motion.p {...itemMotion(0.06)}>
            That curiosity began with a simple question: how does software actually work, and what
            would it take to build it myself? Programming gave me a way to answer both. Every small
            program solved a problem, and every solved problem made the next question more
            interesting.
          </motion.p>

          <motion.p {...itemMotion(0.12)}>
            Artificial intelligence was the field that made that feeling feel bigger. As a Computer
            Science Engineering student specialising in Artificial Intelligence and Machine Learning
            at KCG College of Technology, Chennai, I became fascinated by how models learn from
            data and how that learning becomes something people can actually use. Working on
            NEXERA, an AI-powered brain MRI clinical decision-support prototype, taught me how much
            of that work happens around the model, not inside it.
          </motion.p>

          <motion.p {...itemMotion(0.18)}>
            <em className="p1-about__highlight">A model alone is not a product.</em> It needs data
            pipelines, well-designed APIs and software that holds together under real use. That
            realisation pulled me from models into backend engineering and software architecture,
            and into learning how reliable software is designed. My involvement with DataParts.ai
            added practical AI/ML and software development experience to that learning.
          </motion.p>

          <motion.p {...itemMotion(0.24)}>
            The deeper I went into backend systems, the more one question kept returning:{" "}
            <em className="p1-about__highlight">can this be trusted?</em> It led me to cryptography,
            secrets management and secure infrastructure, and to building tools such as the Open
            Locker SDK. I am still learning in this area, and I want to keep learning it properly.
          </motion.p>

          <motion.p {...itemMotion(0.3)}>
            Today I am a student who builds. I enjoy turning ideas into working systems,
            understanding how dependable software is made, and improving with every project. This is
            a chapter, not the destination.
          </motion.p>

          <motion.p className="p1-about__signature" {...itemMotion(0.36)}>
            {profile.name}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
