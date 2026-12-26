"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";

import { profile } from "@/data/profile";

const contactRows = [
  { label: "LinkedIn", text: "Connect on LinkedIn", href: profile.linkedin, external: true },
  { label: "GitHub", text: "View GitHub profile", href: profile.github, external: true },
  { label: "Resume PDF", text: "Download resume", href: profile.resume, external: true },
] as const;

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: titleRef, offset: ["start 92%", "start 42%"] });
  const meaningfulFill = useTransform(scrollYProgress, [0, 1], ["100% 0%", "0% 0%"]);

  const handleCopyEmail = async () => {
    let success = false;
    try {
      await navigator.clipboard.writeText(profile.email);
      success = true;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      success = document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    if (success) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div ref={rootRef} className="contact-footer-wrap" onPointerMove={handlePointerMove}>
      <section id="contact" className="contact-section" aria-labelledby="contact-heading">
        <div className="chapter-shell">
          <span className="chapter-index">07 / Next</span>
          <h2 id="contact-heading" ref={titleRef} className="closing-title">
            {[
              { text: "LET'S", className: "" },
              { text: "BUILD", className: "" },
              { text: "SOMETHING", className: "" },
              { text: "MEANINGFUL.", className: "closing-title__meaningful" },
            ].map((word, index) => (
              <motion.span
                className={word.className}
                key={word.text}
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.65 }}
                transition={{ duration: reduceMotion ? 0 : 0.68, delay: reduceMotion ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                style={word.className && !reduceMotion ? { backgroundPosition: meaningfulFill } : undefined}
              >
                {word.text}
              </motion.span>
            ))}
          </h2>
          <p className="closing-intro">
            Interested in intelligent systems, secure engineering or building something that matters? Let&apos;s connect.
          </p>

          <div className="contact-rows">
            <motion.div
              className="contact-row"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="contact-row__label">Email</span>
              <a className="contact-row__link" href={`mailto:${profile.email}`}>{profile.email}</a>
              <button className="contact-row__copy" type="button" onClick={handleCopyEmail}>
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span>{copied ? "Copied" : "Copy Email"}</span>
              </button>
              <span className="sr-only" role="status" aria-live="polite">{copied ? "Copied" : ""}</span>
            </motion.div>

            {contactRows.map((row, index) => (
              <motion.div
                className="contact-row"
                key={row.label}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.55 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.12 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="contact-row__label">{row.label}</span>
                <Link className="contact-row__link" href={row.href} target={row.external ? "_blank" : undefined} rel={row.external ? "noreferrer" : undefined}>
                  <span>{row.text}</span><ArrowUpRight className="contact-row__arrow" size={19} aria-hidden="true" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__inner chapter-shell">
          <div className="site-footer__brand">
            <span className="site-footer__copyright">Trinab Shan S</span>
            <span className="site-footer__role">AI/ML &amp; Secure Systems Engineer</span>
          </div>
          <nav className="site-footer__nav" aria-label="Footer navigation">
            <Link href="/#about">About</Link>
            <Link href="/#projects">Projects</Link>
            <Link href="/#achievements">Achievements</Link>
            <Link href={profile.resume} target="_blank" rel="noreferrer">Resume PDF</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
