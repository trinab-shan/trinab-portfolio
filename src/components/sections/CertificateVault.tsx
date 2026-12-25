"use client";

import { Expand, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { achievements } from "@/data/achievements";

type CertificateEntry = {
  id: string;
  achievementTitle: string;
  certificateTitle: string;
  organization: string;
  year: string | null;
  imagePath: string;
};

const VERIFIED_RECOGNITIONS = [
  { index: "01", title: "StartupTN Top 100 Finalist" },
  { index: "02", title: "2× National Hackathon Winner" },
  { index: "03", title: "Wadhwani Young Technocrats 3.0 Winner" },
  { index: "04", title: "CTL Ideathon Winner" },
] as const;

const achievementById = new Map(achievements.map((a) => [a.id, a]));

const CERTIFICATE_ENTRIES: readonly CertificateEntry[] = [
  {
    id: "cert-startuptn",
    achievementTitle: "StartupTN Top 100 Finalist",
    certificateTitle: "StartupTN Top 100 Finalist",
    organization: achievementById.get("startuptn-top-100")?.organization ?? "StartupTN",
    year: null,
    imagePath: achievementById.get("startuptn-top-100")?.certificatePaths[0] ?? "",
  },
  {
    id: "cert-national-hackathon",
    achievementTitle: "2× National Hackathon Winner",
    certificateTitle: "National Hackathon Winner",
    organization: "National-Level Hackathon",
    year: null,
    imagePath: achievementById.get("national-hackathon-winner")?.certificatePaths[0] ?? "",
  },
  {
    id: "cert-simats-hackathon",
    achievementTitle: "2× National Hackathon Winner",
    certificateTitle: "SIMATS Hackathon Winner",
    organization: "SIMATS Engineering",
    year: null,
    imagePath: achievementById.get("national-hackathon-winner")?.certificatePaths[1] ?? "",
  },
  {
    id: "cert-wadhwani",
    achievementTitle: "Wadhwani Young Technocrats 3.0 Winner",
    certificateTitle: "Wadhwani Young Technocrats 3.0 Winner",
    organization:
      achievementById.get("wadhwani-young-technocrats-3")?.organization ?? "Wadhwani Foundation",
    year: null,
    imagePath: achievementById.get("wadhwani-young-technocrats-3")?.certificatePaths[0] ?? "",
  },
  {
    id: "cert-ctl-ideathon",
    achievementTitle: "CTL Ideathon Winner",
    certificateTitle: "Innovision'26 Ideathon — CTL",
    organization: "CTL · Innovision'26",
    year: "2026",
    imagePath: achievementById.get("ctl-ideathon-winner")?.certificatePaths[0] ?? "",
  },
].filter((entry) => Boolean(entry.imagePath));

export function CertificateVault() {
  const [selectedCert, setSelectedCert] = useState<CertificateEntry | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedCert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCert(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert]);

  return (
    <section
      id="achievements"
      className="vault-section"
      aria-labelledby="achievements-heading"
    >
      <div className="vault-section__atmosphere" aria-hidden="true" />
      <div className="phase4-container">
        <header className="phase4-header phase4-header--dark">
          <div>
            <span className="phase4-eyebrow">Verified Archive · 01–04</span>
            <h2 id="achievements-heading" className="phase4-title phase4-title--light">
              Achievements &amp; Certificate Vault
            </h2>
          </div>
          <p className="phase4-intro phase4-intro--light">
            Archival gallery of verified competition and innovation recognitions. Select any
            certificate to inspect the original document in full detail.
          </p>
        </header>

        <ol className="vault-summary-strip" aria-label="Verified achievement summary">
          {VERIFIED_RECOGNITIONS.map((item) => (
            <li key={item.index} className="vault-summary-item">
              <span className="vault-summary-item__index">{item.index}</span>
              <span className="vault-summary-item__title">{item.title}</span>
            </li>
          ))}
        </ol>

        <div className="vault-grid">
          {CERTIFICATE_ENTRIES.map((cert) => (
            <button
              key={cert.id}
              type="button"
              className="cert-card"
              onClick={() => setSelectedCert(cert)}
              aria-label={`View certificate: ${cert.certificateTitle}`}
            >
              <div className="cert-card__media">
                <Image
                  src={cert.imagePath}
                  alt={`${cert.certificateTitle} certificate`}
                  fill
                  sizes="(max-width: 720px) 100vw, (max-width: 1050px) 50vw, 33vw"
                  className="cert-card__img"
                />
                <div className="cert-card__scrim" aria-hidden="true" />
                <span className="cert-card__zoom" aria-hidden="true">
                  <Expand size={15} strokeWidth={1.8} />
                </span>
              </div>

              <div className="cert-card__body">
                <div className="cert-card__meta">
                  <span className="cert-card__org">{cert.organization}</span>
                  {cert.year ? <span className="cert-card__year">{cert.year}</span> : null}
                </div>
                <h3 className="cert-card__title">{cert.certificateTitle}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedCert ? (
        <div
          className="cert-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setSelectedCert(null)}
        >
          <div className="cert-modal__panel" onClick={(event) => event.stopPropagation()}>
            <div className="cert-modal__header">
              <div>
                <span className="cert-modal__org">
                  {selectedCert.organization}
                  {selectedCert.year ? ` · ${selectedCert.year}` : ""}
                </span>
                <h3 id="cert-modal-title" className="cert-modal__title">
                  {selectedCert.certificateTitle}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="cert-modal__close"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate viewer"
              >
                <X size={20} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <div className="cert-modal__frame">
              <Image
                src={selectedCert.imagePath}
                alt={`${selectedCert.certificateTitle} full certificate`}
                fill
                sizes="92vw"
                className="cert-modal__img"
                priority
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
