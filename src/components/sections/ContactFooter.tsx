"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { profile } from "@/data/profile";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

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

  return (
    <div className="contact-footer-wrap">
      <section id="contact" className="contact-section" aria-labelledby="contact-heading">
        <div className="chapter-shell">
          <span className="chapter-index">07 / Next</span>
          <h2 id="contact-heading" className="closing-title">LET&apos;S BUILD SOMETHING MEANINGFUL.</h2>
          <p className="closing-intro">
            Interested in intelligent systems, secure engineering or building something that matters? Let&apos;s connect.
          </p>

          <div className="contact-rows">
            <div className="contact-row">
              <span className="contact-row__label">Email</span>
              <a className="contact-row__link" href={`mailto:${profile.email}`}>{profile.email}</a>
              <div className="contact-row__copy-wrap">
                <button className="contact-row__copy" type="button" onClick={handleCopyEmail}>
                  {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  <span>{copied ? "Copied" : "Copy Email"}</span>
                </button>
                <span className="contact-row__status" aria-live="polite">{copied ? "Copied" : ""}</span>
              </div>
            </div>

            <div className="contact-row">
              <span className="contact-row__label">LinkedIn</span>
              <a className="contact-row__link" href={profile.linkedin} target="_blank" rel="noreferrer">
                <span>Connect on LinkedIn</span><ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>

            <div className="contact-row">
              <span className="contact-row__label">GitHub</span>
              <a className="contact-row__link" href={profile.github} target="_blank" rel="noreferrer">
                <span>View GitHub profile</span><ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>

            <div className="contact-row">
              <span className="contact-row__label">Resume PDF</span>
              <a className="contact-row__link" href={profile.resume} target="_blank" rel="noreferrer">
                <span>Download resume</span><ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <span className="site-footer__copyright">Trinab Shan S</span>
            <span className="site-footer__role">AI/ML &amp; Secure Systems Engineer</span>
          </div>
          <nav className="site-footer__nav" aria-label="Footer navigation">
            <Link href="#about">About</Link>
            <Link href="#projects">Projects</Link>
            <Link href="#achievements">Achievements</Link>
            <Link href={profile.resume} target="_blank" rel="noreferrer">Resume PDF</Link>
            <Link href="#contact">Contact</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
