"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { Project } from "@/types/portfolio";

function SignalComposition({ project }: { project: Project }) {
  const number = String(project.order).padStart(2, "0");
  return (
    <div className={`case-signal case-signal--${project.order}`} aria-label={`${project.name} technology signal composition`}>
      <svg className="case-signal__drawing" viewBox="0 0 1000 520" role="img" aria-label={`${number} gold signal lines for ${project.name}`}>
        <path className="case-signal__line case-signal__line--a" d="M0 375H190L290 275H490L570 355H760L845 270H1000" />
        <path className="case-signal__line case-signal__line--b" d="M0 128H120L220 228H380L485 123H660L755 218H1000" />
        <path className="case-signal__line case-signal__line--c" d="M0 460H320L390 390H610L690 310H1000" />
        <circle className="case-signal__pulse" r="5" cx="0" cy="0">
          <animateMotion dur="8s" repeatCount="indefinite" path="M0 375H190L290 275H490L570 355H760L845 270H1000" />
        </circle>
        <circle className="case-signal__ring" cx="500" cy="260" r="112" />
        <circle className="case-signal__ring case-signal__ring--outer" cx="500" cy="260" r="178" />
      </svg>
      <span className="case-signal__number" aria-hidden="true">{number}</span>
      <div className="case-signal__techs" aria-label="Project technologies">
        {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
      </div>
      <span className="case-signal__caption">{project.name} / SYSTEM SIGNAL</span>
    </div>
  );
}

export function VisualStage({ project }: { project: Project }) {
  const image = project.caseStudyImage ?? project.images[0] ?? project.additionalMedia[0];
  const media = [...project.images, ...project.additionalMedia];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <section className="case-visual" aria-label={`${project.name} visual stage`}>
      {image ? (
        <>
          <button
            className="case-visual__product-image"
            type="button"
            aria-label={`Open full image: ${image.label}`}
            onClick={() => setIsOpen(true)}
          >
            <Image
              src={image.path}
              alt={image.label}
              width={image.width}
              height={image.height}
              quality={95}
              sizes="(max-width: 760px) calc(100vw - 1rem), calc(100vw - 4rem)"
            />
          </button>
          <dialog
            className="case-image-dialog"
            ref={dialogRef}
            aria-label={`Full image: ${image.label}`}
            onClose={() => setIsOpen(false)}
            onClick={(event) => {
              if (event.target === event.currentTarget) setIsOpen(false);
            }}
          >
            <button className="case-image-dialog__close" type="button" onClick={() => setIsOpen(false)}>
              Close <span aria-hidden="true">×</span>
            </button>
            <Image
              src={image.path}
              alt={image.label}
              width={image.width}
              height={image.height}
              quality={100}
              sizes="100vw"
            />
          </dialog>
        </>
      ) : (
        <div className="case-visual__surface">
          <div className="case-visual__inner">
            <span className="case-kicker">Visual Stage</span>
            {media.length ? (
              <div className="case-visual__gallery">
                {media.map((item, index) => (
                  <figure key={`${item.path}-${index}`}>
                    <div className="case-visual__image">
                      <Image src={item.path} alt={item.label} fill sizes="(max-width: 760px) 100vw, 72vw" />
                    </div>
                    <figcaption>{item.label}</figcaption>
                  </figure>
                ))}
              </div>
            ) : <SignalComposition project={project} />}
          </div>
        </div>
      )}
    </section>
  );
}
