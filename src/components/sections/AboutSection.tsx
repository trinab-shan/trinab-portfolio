"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion";
import { useRef, useState } from "react";

const storyParagraphs = [
  "I became interested in technology by wanting to understand what happens beneath the surface. What started with curiosity about software and intelligence gradually developed into an interest in the systems that make technology reliable, secure and useful.",
  "Building projects and working with others at hackathons has helped me turn questions into systems I can test and learn from. I'm still learning, and I want to grow into an engineer who builds technology worthy of trust.",
] as const;

const layers = ["Interface", "Intelligence", "Backend", "Security"] as const;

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

function BeneathSurfaceGraphic({ reduceMotion }: { reduceMotion: boolean }) {
  const [activeLayer, setActiveLayer] = useState<number | null>(null);

  return (
    <div className="about-system" aria-label="Four layers beneath the surface">
      <svg className="about-system__signal" viewBox="0 0 320 360" preserveAspectRatio="none" aria-hidden="true">
        <path className="about-system__signal-track" d="M160 15 V345" />
        <motion.path
          className="about-system__signal-flow"
          d="M160 15 V345"
          pathLength="1"
          initial={reduceMotion ? false : { strokeDashoffset: 1 }}
          animate={reduceMotion ? undefined : { strokeDashoffset: [1, 0] }}
          transition={reduceMotion ? undefined : { duration: 4.6, ease: "linear", repeat: Infinity }}
        />
      </svg>
      <div className="about-system__layers">
        {layers.map((layer, index) => (
          <motion.button
            className={`about-system__layer${activeLayer === index ? " is-active" : ""}`}
            type="button"
            key={layer}
            aria-pressed={activeLayer === index}
            onClick={() => setActiveLayer(activeLayer === index ? null : index)}
            initial={reduceMotion ? false : { y: 0, opacity: 0.75 }}
            whileInView={{ y: (index - 1.5) * 12, opacity: 1 }}
            viewport={{ once: true, amount: 0.65 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.16 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>{layer}</span>
            <span className="about-system__rule" aria-hidden="true" />
          </motion.button>
        ))}
      </div>
      <span className="about-system__caption">BENEATH THE SURFACE</span>
    </div>
  );
}

export function AboutSection() {
  const storyRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: storyRef, offset: ["start 86%", "end 28%"] });
  const scrollColor = useTransform(scrollYProgress, [0, 0.55, 1], ["#776d5e", "#443c32", "#1c1712"]);

  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="chapter-shell about-editorial__layout">
        <div className="about-editorial__copy">
          <header className="about-editorial__header">
            <span className="chapter-index">02 / Story</span>
            <h2 id="about-heading" className="editorial-title">
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
              >BEHIND THE</motion.span>
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
              >ENGINEER</motion.span>
            </h2>
          </header>

          <div className="about-editorial__story" ref={storyRef}>
            <motion.div initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.18 }}>
              <ScrollText text={storyParagraphs[0]} color={scrollColor} />
            </motion.div>
            <motion.p className="about-editorial__pull" initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.28 }}>
              I wanted to understand what happens behind it.
            </motion.p>
            <motion.div initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.38 }}>
              <ScrollText text={storyParagraphs[1]} color={scrollColor} />
            </motion.div>
          </div>
        </div>

        <BeneathSurfaceGraphic reduceMotion={Boolean(reduceMotion)} />

        <aside className="about-editorial__education" aria-label="Education">
          <span className="chapter-index">Education</span>
          <p>B.E. Computer Science and Engineering (AI &amp; ML), KCG College of Technology, Chennai</p>
        </aside>
      </div>
    </section>
  );
}
