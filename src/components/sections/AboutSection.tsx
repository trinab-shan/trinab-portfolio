"use client";

import { motion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion";
import { useRef } from "react";

const storyParagraphs = [
  "I became interested in technology by wanting to understand what happens beneath the surface. What started with curiosity about software and intelligence gradually developed into an interest in the systems that make technology reliable, secure and useful.",
  "Building projects and working with others at hackathons has helped me turn questions into systems I can test and learn from. I'm still learning, and I want to grow into an engineer who builds technology worthy of trust.",
] as const;

function ScrollText({ text, color }: { text: string; color: MotionValue<string> }) {
  const tokens = text.match(/\s+|\S+/g) ?? [];

  return (
    <p>
      {tokens.map((token, index) => (
        <motion.span className="about-editorial__word" key={`${index}-${token}`} style={{ color }}>
          {token}
        </motion.span>
      ))}
    </p>
  );
}

export function AboutSection() {
  const storyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start 86%", "end 28%"],
  });
  const scrollColor = useTransform(scrollYProgress, [0, 0.55, 1], ["#665c4e", "#413a31", "#171614"]);

  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="chapter-shell">
        <header className="about-editorial__header">
          <span className="chapter-index">02 / Story</span>
          <h2 id="about-heading" className="editorial-title">
            <span>BEHIND THE</span>
            <span>ENGINEER</span>
          </h2>
        </header>

        <div className="about-editorial__grid">
          <aside className="about-editorial__education" aria-label="Education">
            <p>B.E. Computer Science and Engineering (AI &amp; ML), KCG College of Technology, Chennai</p>
          </aside>

          <div className="about-editorial__story" ref={storyRef}>
            <ScrollText text={storyParagraphs[0]} color={scrollColor} />
            <p className="about-editorial__pull">I wanted to understand what happens behind it.</p>
            <ScrollText text={storyParagraphs[1]} color={scrollColor} />
          </div>
        </div>
      </div>
    </section>
  );
}
