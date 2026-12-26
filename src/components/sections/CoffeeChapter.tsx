"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function CoffeeChapter({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start end", "start 12%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], ["56px", "40px"]);

  return (
    <section ref={rootRef} className={`coffee-chapter ${className}`.trim()}>
      <motion.div
        className="coffee-chapter__surface"
        aria-hidden="true"
        style={reduceMotion ? undefined : { scaleX, borderTopLeftRadius: radius, borderTopRightRadius: radius }}
      />
      <div className="coffee-chapter__content">{children}</div>
    </section>
  );
}
