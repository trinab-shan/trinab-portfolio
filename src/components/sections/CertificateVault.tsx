"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Certificate = {
  id: string;
  title: string;
  issuer?: string;
  year?: string;
  date?: string;
  image: string;
};

const certificates: readonly Certificate[] = [
  {
    id: "startup-tn",
    title: "AI for Social Impact Challenge 2026 — Top 100 Finalist",
    issuer: "HCL Foundation · StartupTN",
    year: "2026",
    date: "15 July 2026",
    image: "/certificates/1 - StartupTN Top 100 Finalist.jpg",
  },
  {
    id: "studai-foundry",
    title: "StudAI Foundry Season 2 — 3rd Place",
    issuer: "StudAI One · Rajalakshmi Institute of Technology",
    year: "2026",
    date: "28 August 2026",
    image: "/certificates/2 - Winner - National Hackathon.jpg",
  },
  {
    id: "aashav",
    title: "AASHAV 2026 — National Level Hackathon Winners",
    issuer: "SIMATS Engineering · Department of Machine Learning",
    year: "2026",
    date: "29 August 2026",
    image: "/certificates/3 - Winner - SIMATS.png",
  },
  {
    id: "antariksh",
    title: "Bharatiya Antariksh Hackathon — Participation",
    issuer: "ISRO · Hack2Skill",
    year: "2026",
    image: "/certificates/4 - Screenshot 2026-12-16 143525.png",
  },
  {
    id: "innovision",
    title: "Innovision ’26 Ideathon — 1st Prize",
    issuer: "Centre for Transformational Leadership · KCG College of Technology",
    year: "2026",
    date: "11 July 2026",
    image: "/certificates/5 - Winners - Innovision'26 Ideathon.jpg",
  },
  {
    id: "tech-horizon",
    title: "TECH HORIZON 2.0 — Domain Excellence",
    issuer: "Guru Nanak Institutions Technical Campus",
    image: "/certificates/6 - Domain Excellence - National Hackathon Hyderabad.jpg",
  },
  {
    id: "ai-masterclass",
    title: "Student AI Masterclass — Participation",
    issuer: "Google for Education AI Implementation Program",
    year: "2026",
    image: "/certificates/7 - Google Masterclass.png",
  },
  {
    id: "hack-in-hills",
    title: "Hack in Hills ’26 — Top 500 Participant",
    issuer: "Nexido · Web3India · BuilderBase",
    year: "2026",
    image: "/certificates/8 - Hack In Hills - Manali.png",
  },
  {
    id: "hack-fusion",
    title: "Hack Fusion 2026 — Participation",
    issuer: "Chennai Institute of Technology",
    year: "2026",
    image: "/certificates/9 - Hack Fusion.jpg",
  },
  {
    id: "young-technocrats",
    title: "Young Technocrats 3.0 — Participant",
    issuer: "Wadhwani Ignite · KCG College of Technology",
    year: "2026",
    date: "12–13 March 2026",
    image: "/certificates/10 - Young Technocrats 3.0.jpg",
  },
  {
    id: "national-hackathon",
    title: "National Hackathon Certificate",
    image: "/certificates/11 - National Hackathon.jpg",
  },
  {
    id: "neuramorphix",
    title: "NeuraMorphix HackForge 2026 — Participation",
    issuer: "SRM Institute of Science and Technology",
    year: "2026",
    image: "/certificates/12 - NeuraMorphix HackForge.jpg",
  },
  {
    id: "tata-imagination",
    title: "Tata Imagination Challenge 2026 — Participation",
    issuer: "Tata Group",
    year: "2026",
    image: "/certificates/13 - TATA.png",
  },
  {
    id: "specathon",
    title: "SpeCathon 2026 — Participation",
    issuer: "St. Peter’s Engineering College · Gradient Club",
    year: "2026",
    image: "/certificates/14 - National Hackathon - Hyderabad.jpg",
  },
] as const;

const highlightIds = ["studai-foundry", "startup-tn", "innovision"] as const;
const featureIndex = certificates.findIndex((certificate) => certificate.id === "aashav");

function CertificateImage({ certificate, sizes, priority = false }: {
  certificate: Certificate;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={certificate.image}
      alt={`${certificate.title} certificate`}
      fill
      sizes={sizes}
      priority={priority}
      className="vault-certificate-image"
    />
  );
}

export function CertificateVault() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const openCertificate = useCallback((index: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelectedIndex(index);
  }, []);

  const closeViewer = useCallback(() => setSelectedIndex(null), []);

  const moveCertificate = useCallback((direction: -1 | 1) => {
    setSelectedIndex((current) => {
      if (current === null) return current;
      return (current + direction + certificates.length) % certificates.length;
    });
  }, []);

  const isOpen = selectedIndex !== null;

  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY;
    const previousBodyStyle = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    };
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeViewer();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveCertificate(-1);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        moveCertificate(1);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      ));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousBodyStyle.overflow;
      document.body.style.position = previousBodyStyle.position;
      document.body.style.top = previousBodyStyle.top;
      document.body.style.width = previousBodyStyle.width;
      window.scrollTo(0, scrollY);
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [isOpen, closeViewer, moveCertificate]);

  const selectedCertificate = selectedIndex === null ? null : certificates[selectedIndex];

  return (
    <section id="achievements" className="vault-section" aria-labelledby="achievements-heading">
      <div className="chapter-shell">
        <header className="vault-header">
          <div>
            <span className="chapter-index">06 / Recognition</span>
            <h2 id="achievements-heading" className="vault-title">MILESTONES &amp; RECOGNITION</h2>
          </div>
        </header>

        <div className="vault-feature">
          <button
            type="button"
            className="vault-feature__image-button"
            onClick={(event) => openCertificate(featureIndex, event.currentTarget)}
            aria-label={`Open certificate: ${certificates[featureIndex].title}`}
          >
            <CertificateImage certificate={certificates[featureIndex]} sizes="(max-width: 767px) 100vw, 58vw" priority />
          </button>
          <div className="vault-feature__caption">
            <span className="vault-feature__kicker">Featured recognition · {certificates[featureIndex].date}</span>
            <h3 className="vault-feature__title">{certificates[featureIndex].title}</h3>
            <p className="vault-feature__copy">
              Team Nexera received the Winners recognition at the AASHAV 2026 national-level hackathon, organised by SIMATS Engineering.
            </p>
          </div>
        </div>

        <div className="vault-highlights" aria-label="Recognition highlights">
          <span className="chapter-index vault-highlights__label">Selected highlights</span>
          {highlightIds.map((id) => {
            const index = certificates.findIndex((certificate) => certificate.id === id);
            const certificate = certificates[index];
            return (
              <button
                type="button"
                className="vault-highlight"
                key={certificate.id}
                onClick={(event) => openCertificate(index, event.currentTarget)}
                aria-label={`Open certificate: ${certificate.title}`}
              >
                <span className="vault-highlight__number">{String(index + 1).padStart(2, "0")}</span>
                <span className="vault-highlight__title">{certificate.title}</span>
              </button>
            );
          })}
        </div>

        <div className="vault-archive">
          <div className="vault-archive__heading">
            <h3>Certificate archive</h3>
            <span>{String(certificates.length).padStart(2, "0")} documents</span>
          </div>
          <ol className="vault-archive__list">
            {certificates.map((certificate, index) => (
              <li className="vault-archive__item" key={certificate.id}>
                <button
                  type="button"
                  className="vault-row"
                  onClick={(event) => openCertificate(index, event.currentTarget)}
                  aria-label={`Open certificate ${String(index + 1).padStart(2, "0")}: ${certificate.title}${certificate.issuer ? `, ${certificate.issuer}` : ""}${certificate.year ? `, ${certificate.year}` : ""}`}
                >
                  <span className="vault-row__number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="vault-row__title">{certificate.title}</span>
                  {certificate.issuer ? <span className="vault-row__issuer">{certificate.issuer}</span> : <span className="vault-row__issuer" />}
                  {certificate.year ? <span className="vault-row__year">{certificate.year}</span> : <span className="vault-row__year" />}
                  <span className="vault-row__preview" aria-hidden="true">
                    <CertificateImage certificate={certificate} sizes="20vw" />
                  </span>
                  <span className="vault-row__thumb" aria-hidden="true">
                    <CertificateImage certificate={certificate} sizes="(max-width: 767px) 72vw, 0vw" />
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {selectedCertificate && selectedIndex !== null ? (
        <div
          className="vault-viewer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vault-viewer-title"
          ref={dialogRef}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeViewer();
          }}
        >
          <div className="vault-viewer__panel">
            <div className="vault-viewer__header">
              <div>
                <span className="vault-viewer__meta">
                  {selectedCertificate.issuer ? `${selectedCertificate.issuer} · ` : ""}
                  {selectedCertificate.date ?? selectedCertificate.year ?? "Certificate archive"}
                </span>
                <h3 className="vault-viewer__title" id="vault-viewer-title">{selectedCertificate.title}</h3>
              </div>
              <button ref={closeButtonRef} className="vault-viewer__close" type="button" aria-label="Close certificate viewer" onClick={closeViewer}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div className="vault-viewer__image-area">
              <button className="vault-viewer__step" type="button" aria-label="Previous certificate" onClick={() => moveCertificate(-1)}>
                <ArrowLeft size={19} aria-hidden="true" />
              </button>
              <div className="vault-viewer__frame">
                <CertificateImage certificate={selectedCertificate} sizes="(max-width: 767px) 86vw, 78vw" priority />
              </div>
              <button className="vault-viewer__step" type="button" aria-label="Next certificate" onClick={() => moveCertificate(1)}>
                <ArrowRight size={19} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
