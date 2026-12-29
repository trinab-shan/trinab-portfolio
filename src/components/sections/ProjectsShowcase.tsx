"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { siGithub } from "simple-icons";

import { projects } from "@/data/projects";
import type { Project } from "@/types/portfolio";

const TOTAL_PROJECTS = projects.length;
const REPOSITORY_OVERRIDES: Record<string, string> = {
  "open-locker": "https://github.com/trinab-shan/Open_Locker",
  "open-plate": "https://github.com/trinab-shan/dapa_open_plate",
  certiwipe: "https://github.com/trinab-shan/CertiWipe",
};

function formatOrder(order: number): string {
  return String(order).padStart(2, "0");
}

function getWrappedOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff <= -half) diff += total;
  return diff;
}

function ProjectCardArtwork({ project }: { project: Project }) {
  const orderLabel = formatOrder(project.order);

  if (project.images.length > 0) {
    const primary = project.images[0];
    return (
      <Image
        src={primary.path}
        alt={primary.label}
        fill
        sizes="(max-width: 720px) 82vw, (max-width: 1050px) 52vw, 460px"
        className="wave-card__img"
      />
    );
  }

  return (
    <div className={`wave-card__artwork wave-card__artwork--v${project.order}`} aria-hidden="true">
      <div className="wave-card__orb wave-card__orb--a" />
      <div className="wave-card__orb wave-card__orb--b" />
      <div className="wave-card__geo-ring" />
      <div className="wave-card__geo-grid" />
      <span className="wave-card__bg-num">{orderLabel}</span>
    </div>
  );
}

export function ProjectsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const dragDeltaX = useRef(0);
  const didDrag = useRef(false);

  const activeProject = projects[activeIndex];
  const repositoryUrl = REPOSITORY_OVERRIDES[activeProject.slug] ?? activeProject.githubUrl;

  const stepCarousel = useCallback((direction: 1 | -1) => {
    setActiveIndex((current) => (current + direction + TOTAL_PROJECTS) % TOTAL_PROJECTS);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    dragStartX.current = event.clientX;
    dragDeltaX.current = 0;
    didDrag.current = false;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    dragDeltaX.current = event.clientX - dragStartX.current;
    if (Math.abs(dragDeltaX.current) > 8) {
      didDrag.current = true;
    }
  };

  const handlePointerUp = () => {
    if (dragStartX.current === null) return;
    const delta = dragDeltaX.current;
    dragStartX.current = null;
    dragDeltaX.current = 0;

    if (Math.abs(delta) > 42) {
      stepCarousel(delta < 0 ? 1 : -1);
    }
    window.setTimeout(() => { didDrag.current = false; }, 0);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepCarousel(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepCarousel(-1);
    }
  };

  return (
    <section
      id="projects"
      className="projects-gallery"
      aria-labelledby="projects-heading"
      onKeyDown={handleKeyDown}
    >
      <div className="projects-gallery__atmosphere" aria-hidden="true" />

      <div className="projects-gallery__inner">
        <header className="projects-gallery__header">
          <div>
            <span className="projects-gallery__eyebrow">03 / Work</span>
            <h2 id="projects-heading" className="projects-gallery__heading">
              SELECTED PROJECTS
            </h2>
            <p className="projects-gallery__intro">
              A collection of problems explored, engineered and built.
            </p>
          </div>

          <div className="projects-gallery__counter-wrap">
            <span className="projects-gallery__counter" aria-live="polite">
              {formatOrder(activeProject.order)} <span>/ {formatOrder(TOTAL_PROJECTS)}</span>
            </span>
            <div className="projects-gallery__nav-buttons">
              <button
                type="button"
                className="glass-nav-btn"
                onClick={() => stepCarousel(-1)}
                aria-label="Previous project"
              >
                <ArrowLeft size={17} strokeWidth={1.8} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="glass-nav-btn"
                onClick={() => stepCarousel(1)}
                aria-label="Next project"
              >
                <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        <div
          className="wave-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="Engineering projects"
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {projects.map((project, index) => {
            const offset = getWrappedOffset(index, activeIndex, TOTAL_PROJECTS);
            const isActive = offset === 0;
            const orderLabel = formatOrder(project.order);

            return (
              <button
                key={project.id}
                type="button"
                className={`wave-card${isActive ? " wave-card--active" : ""}`}
                data-offset={offset}
                aria-label={`Select project ${orderLabel}: ${project.name}`}
                aria-pressed={isActive}
                onClick={() => {
                  if (didDrag.current) {
                    didDrag.current = false;
                    return;
                  }
                  setActiveIndex(index);
                }}
              >
                <div className="wave-card__frame">
                  <ProjectCardArtwork project={project} />
                  <div className="wave-card__glass-overlay" aria-hidden="true" />

                  <div className="wave-card__top">
                    <span className="wave-card__num">{orderLabel}</span>
                    <span className="wave-card__status">{project.status}</span>
                  </div>

                  <div className="wave-card__bottom">
                    <span className="wave-card__domain">{project.domains.join(" · ")}</span>
                    <h3 className="wave-card__title">{project.name}</h3>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="wave-dots" role="tablist" aria-label="Choose project">
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Project ${formatOrder(project.order)}: ${project.name}`}
                className={`wave-dot${isActive ? " wave-dot--active" : ""}`}
                onClick={() => setActiveIndex(index)}
              />
            );
          })}
        </div>

        <article className="project-spotlight" aria-live="polite">
          <div className="project-spotlight__top">
            <div className="project-spotlight__identity">
              <span className="project-spotlight__num">{formatOrder(activeProject.order)}</span>
              <div>
                <h3 className="project-spotlight__name">{activeProject.name}</h3>
                <p className="project-spotlight__subtitle">{activeProject.title}</p>
              </div>
            </div>
            <span className="project-spotlight__status">{activeProject.status}</span>
          </div>

          <p className="project-spotlight__desc">{activeProject.homeDescription}</p>

          <div className="project-spotlight__meta">
            <div className="project-spotlight__role">
              <span className="project-spotlight__label">Role &amp; Contribution</span>
              <span className="project-spotlight__value">{activeProject.role}</span>
            </div>

            <div className="project-spotlight__stack">
              <span className="project-spotlight__label">Technology Stack</span>
              <ul className="project-spotlight__tags" aria-label={`${activeProject.name} stack`}>
                {activeProject.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="project-spotlight__actions">
            <Link
              href={activeProject.caseStudyPath}
              className="project-spotlight__button project-spotlight__button--case-study"
            >
              <span>View Case Study</span>
              <ArrowRight className="project-spotlight__button-icon" size={15} strokeWidth={2} aria-hidden="true" />
            </Link>

            {repositoryUrl ? (
              <a
                className="project-spotlight__button project-spotlight__button--github"
                href={repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub Repo for ${activeProject.name} (opens in a new tab)`}
              >
                <svg className="project-spotlight__button-icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d={siGithub.path} />
                </svg>
                <span>GitHub Repo</span>
                <ArrowUpRight className="project-spotlight__button-icon" size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            ) : null}

            {activeProject.liveDemoUrl ? (
              <a
                className="glass-action-btn glass-action-btn--gold"
                href={activeProject.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>Live Demo</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </article>
      </div>
    </section>
  );
}
