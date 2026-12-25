"use client";

import { ArrowDownToLine, ArrowUpRight, Check, CodeXml, ContactRound, Copy, Mail } from "lucide-react";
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
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <div className="contact-footer-wrap">
      <section
        id="contact"
        className="contact-section"
        aria-labelledby="contact-heading"
      >
        <div className="contact-section__atmosphere" aria-hidden="true" />
        <div className="phase4-container">
          <div className="contact-card">
            <div className="contact-card__content">
              <span className="phase4-eyebrow">Direct Channels</span>
              <h2 id="contact-heading" className="contact-card__title">
                Let&apos;s build something grounded and resilient.
              </h2>
              <p className="contact-card__intro">
                Open to conversations around software engineering, AI/ML architecture, research
                collaborations, and technical opportunities.
              </p>
            </div>

            <div className="contact-card__actions">
              <div className="contact-email-row">
                <a
                  href={`mailto:${profile.email}`}
                  className="contact-btn contact-btn--primary"
                  aria-label={`Send email to ${profile.email}`}
                >
                  <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
                  <span>{profile.email}</span>
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  className={`contact-btn contact-btn--copy${copied ? " contact-btn--copied" : ""}`}
                  onClick={handleCopyEmail}
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} strokeWidth={1.8} aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="contact-links-row">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-btn"
                  aria-label="GitHub profile (opens in a new tab)"
                >
                  <CodeXml size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-btn"
                  aria-label="LinkedIn profile (opens in a new tab)"
                >
                  <ContactRound size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>

                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-btn contact-btn--gold"
                  aria-label="Download Resume PDF (opens in a new tab)"
                >
                  <ArrowDownToLine size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="phase4-container site-footer__inner">
          <div className="site-footer__brand">
            <span className="site-footer__copyright">© Trinab Shan.</span>
            <span className="site-footer__role">{profile.title}</span>
          </div>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            <Link href="#projects">Projects</Link>
            <Link href="#achievements">Achievements</Link>
            <Link href="#about">About</Link>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              Resume
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
